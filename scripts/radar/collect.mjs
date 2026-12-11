#!/usr/bin/env node
/**
 * 비자이토 트립 — 여행 DB 레이더 수집기.
 *
 *   node scripts/radar/collect.mjs                 # 전체 수집 → src/data/radar/latest.json
 *   node scripts/radar/collect.mjs --only=wikidata # 한 출처만
 *   node scripts/radar/collect.mjs --dry           # 파일 쓰지 않고 결과만 확인
 *
 * 비용 0원 원칙: 인증키가 필요 없는 위키데이터(CC0)는 항상 돌고,
 * TourAPI·고캠핑·KOPIS 는 환경변수에 인증키가 있을 때만 호출한다.
 * 한 출처가 실패하면 그 출처의 **이전 수집분을 그대로 남기고** 실패 이유를 스냅샷에 적는다.
 */
import { mkdir, readFile, rename, writeFile, appendFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { sources as sourceCatalog, categories as categoryCatalog } from "./lib/categories.mjs";
import { buildStats, dedupeItems, mergeWithPrevious } from "./lib/items.mjs";
import { provinces as provinceCatalog, provinceIntro } from "./lib/provinces.mjs";
import { collectWikidata } from "./sources/wikidata.mjs";
import { collectTourApi } from "./sources/tourapi.mjs";
import { collectGoCamping } from "./sources/gocamping.mjs";
import { collectKopis } from "./sources/kopis.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry");
const onlyArg = args.find((arg) => arg.startsWith("--only="));
const only = onlyArg ? onlyArg.slice("--only=".length).split(",").map((s) => s.trim()) : null;
const outDir = resolve(root, "src/data/radar");
const now = new Date();

function say(message) {
  console.log(message);
}

async function readPrevious() {
  try {
    const text = await readFile(join(outDir, "latest.json"), "utf8");
    const parsed = JSON.parse(text);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      sources: Array.isArray(parsed.sources) ? parsed.sources : [],
      generatedAt: parsed.generatedAt ?? null,
    };
  } catch (error) {
    if (error.code !== "ENOENT") say(`이전 스냅샷을 읽지 못했습니다 (${error.code ?? error.message}) — 새로 만듭니다.`);
    return { items: [], sources: [], generatedAt: null };
  }
}

async function writeAtomic(fileName, contents) {
  await mkdir(dirname(join(outDir, fileName)), { recursive: true });
  const target = join(outDir, fileName);
  const temp = `${target}.tmp`;
  await writeFile(temp, contents, "utf8");
  await rename(temp, target);
}

const previous = await readPrevious();
say(`여행 DB 레이더 시작 — ${now.toISOString()}${dryRun ? " (dry)" : ""}`);

const freshItems = [];
const retainedPrevious = [];
const sourceReports = [];
const activeSources = new Set();

async function runSource(id, task) {
  if (only && !only.includes(id)) {
    const before = previous.sources.find((s) => s.id === id);
    sourceReports.push(before ?? { id, status: "skipped", items: 0 });
    return;
  }
  const startedAt = Date.now();
  try {
    const result = await task();
    if (result.status === "ok" || result.status === "partial") {
      activeSources.add(id);
      freshItems.push(...result.items);
      // TourAPI 처럼 하루에 일부 지역만 받는 출처는, 이번에 받지 않은 지역의 이전 수집분을 남긴다.
      const scopeProvinces = result.scope?.provinces ?? null;
      if (scopeProvinces) {
        const freshIds = new Set(result.items.map((item) => item.id));
        for (const item of previous.items) {
          if (item.source !== id || freshIds.has(item.id)) continue;
          if (!scopeProvinces.includes(item.province)) retainedPrevious.push(item);
        }
      }
    }
    sourceReports.push({
      id,
      status: result.status,
      items: result.items.length,
      note: result.note ?? "",
      calls: result.calls ?? 0,
      durationMs: Date.now() - startedAt,
      lastSuccessAt:
        result.status === "ok" || result.status === "partial"
          ? now.toISOString()
          : (previous.sources.find((s) => s.id === id)?.lastSuccessAt ?? null),
    });
  } catch (error) {
    sourceReports.push({
      id,
      status: "failed",
      items: 0,
      note: String(error.message ?? error).slice(0, 240),
      durationMs: Date.now() - startedAt,
      lastSuccessAt: previous.sources.find((s) => s.id === id)?.lastSuccessAt ?? null,
    });
    console.warn(`  ${id} 실패: ${String(error.message ?? error).slice(0, 160)}`);
  }
}

await runSource("wikidata", () => collectWikidata({ now, only: null }));
await runSource("tourapi", () => collectTourApi({ key: process.env.TOURAPI_SERVICE_KEY, now, log: say }));
await runSource("gocamping", () => collectGoCamping({ key: process.env.GOCAMPING_SERVICE_KEY, now, log: say }));
await runSource("kopis", () => collectKopis({ key: process.env.KOPIS_SERVICE_KEY, now, log: say }));

const previousKept = previous.items.filter((item) => !activeSources.has(item.source));
const merged = mergeWithPrevious([...previousKept, ...retainedPrevious], freshItems, new Set());
// 활성 출처(이번에 정상 수집된 출처)의 이전 항목은 새 결과로 대체된다 — 기간이 지난 공연이 남지 않는다.
const items = merged;
const stats = buildStats(items);

const snapshot = {
  schema: 1,
  generatedAt: now.toISOString(),
  site: "https://travel.bizaito.com",
  nextRunHint: "매일 06:30 (KST) GitHub Actions",
  sources: sourceReports.map((report) => {
    const meta = sourceCatalog.find((s) => s.id === report.id);
    return {
      ...report,
      name: meta?.name ?? report.id,
      operator: meta?.operator ?? "",
      license: meta?.license ?? "",
      keyed: meta?.keyed ?? false,
      keyEnv: meta?.keyEnv ?? null,
      url: meta?.url ?? "",
      note: report.note || meta?.note || "",
    };
  }),
  stats,
  categories: categoryCatalog.map(({ code, ko, noun }) => ({ code, ko, noun })),
  provinces: provinceCatalog.map(({ code, ko, short, slug }) => ({
    code,
    ko,
    short,
    slug,
    intro: provinceIntro[code] ?? "",
  })),
  items,
};

say(
  `수집 결과: ${stats.total}건 (좌표 ${stats.withCoords} · 지역확인 ${stats.withProvince}) · ` +
    sourceReports.map((s) => `${s.id}=${s.status}/${s.items}`).join(" "),
);

if (!dryRun) {
  await writeAtomic("latest.json", `${JSON.stringify(snapshot, null, 1)}\n`);
  const runLine = JSON.stringify({
    at: now.toISOString(),
    total: stats.total,
    byCategory: stats.byCategory,
    sources: sourceReports.map((s) => ({ id: s.id, status: s.status, items: s.items })),
  });
  await appendFile(join(outDir, "runs.jsonl"), `${runLine}\n`, "utf8");
  say(`저장 완료: src/data/radar/latest.json`);
}

export { dedupeItems };
