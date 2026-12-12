#!/usr/bin/env node
/**
 * 제휴 링크 생성기.
 *
 * 1) Travelpayouts 파트너 링크 API 로 자동 변환
 *    TRAVELPAYOUTS_TOKEN=... TRAVELPAYOUTS_MARKER=... TRAVELPAYOUTS_TRS=... \
 *      node scripts/affiliate/build-links.mjs
 *
 * 2) 직접 승인받은 링크(마이리얼트립·여기어때·야놀자 등) 등록
 *      node scripts/affiliate/build-links.mjs --set myrealtrip-stay "https://..."
 *
 * 옵션: --dry (요청만 출력), --only=id,id (일부만)
 *
 * 토큰은 파일에 남기지 않는다. 결과만 `src/data/affiliate-links.json` 에 쓴다.
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { targets, targetById } from "./targets.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const STORE = resolve(HERE, "../../src/data/affiliate-links.json");
const API = "https://api.travelpayouts.com/links/v1/create";
const BATCH = 10;

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const onlyArg = args.find((arg) => arg.startsWith("--only="));
const only = onlyArg ? new Set(onlyArg.slice("--only=".length).split(",").filter(Boolean)) : null;
const setIndex = args.indexOf("--set");

function fail(message) {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
}

function isHttps(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

async function loadStore() {
  try {
    const raw = await readFile(STORE, "utf8");
    const parsed = JSON.parse(raw);
    return {
      schema: 1,
      generatedAt: parsed.generatedAt ?? null,
      source: parsed.source ?? null,
      links: parsed.links && typeof parsed.links === "object" ? { ...parsed.links } : {},
    };
  } catch {
    return { schema: 1, generatedAt: null, source: null, links: {} };
  }
}

async function saveStore(store) {
  const ids = Object.keys(store.links).sort();
  const next = {
    schema: 1,
    generatedAt: store.generatedAt,
    source: store.source,
    links: Object.fromEntries(ids.map((id) => [id, store.links[id]])),
  };
  await writeFile(STORE, `${JSON.stringify(next, null, 2)}\n`, "utf8");
}

async function setManual(id, url) {
  if (!targetById.has(id)) fail(`알 수 없는 id: ${id}\n사용 가능: ${targets.map((t) => t.id).join(", ")}`);
  if (!isHttps(url)) fail("링크는 https 로 시작해야 합니다.");
  const store = await loadStore();
  store.links[id] = url;
  store.generatedAt = new Date().toISOString();
  store.source = store.source ?? "manual";
  if (dry) {
    console.log(`[dry] ${id} ← ${url}`);
    return;
  }
  await saveStore(store);
  console.log(`✓ ${id} 링크 등록: ${url}`);
}

async function createLinks() {
  const token = process.env.TRAVELPAYOUTS_TOKEN;
  const marker = process.env.TRAVELPAYOUTS_MARKER;
  const trs = process.env.TRAVELPAYOUTS_TRS;
  if (!token || !marker || !trs) {
    fail(
      "환경변수가 필요합니다: TRAVELPAYOUTS_TOKEN · TRAVELPAYOUTS_MARKER · TRAVELPAYOUTS_TRS\n" +
        "  (Travelpayouts → 프로필: API token / 화면 오른쪽 아래 marker / 프로젝트 목록의 trs)",
    );
  }

  const queue = targets.filter((t) => t.network === "travelpayouts" && (!only || only.has(t.id)));
  if (queue.length === 0) fail("변환할 대상이 없습니다.");

  const store = await loadStore();
  const failures = [];
  let saved = 0;

  for (let start = 0; start < queue.length; start += BATCH) {
    const chunk = queue.slice(start, start + BATCH);
    const body = {
      trs: Number(trs),
      marker: Number(marker),
      shorten: false,
      links: chunk.map((target) => ({ url: target.url, sub_id: target.id })),
    };

    if (dry) {
      console.log(`[dry] ${chunk.length}건 요청: ${chunk.map((t) => t.id).join(", ")}`);
      continue;
    }

    let payload;
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Access-Token": token },
        body: JSON.stringify(body),
      });
      const text = await response.text();
      if (!response.ok) {
        failures.push(`${start / BATCH + 1}번째 묶음 HTTP ${response.status}: ${text.slice(0, 300)}`);
        continue;
      }
      payload = JSON.parse(text);
    } catch (error) {
      failures.push(`${start / BATCH + 1}번째 묶음 요청 실패: ${error.message}`);
      continue;
    }

    const rows = payload?.result?.links ?? [];
    if (rows.length !== chunk.length) {
      failures.push(`${start / BATCH + 1}번째 묶음 응답 개수 불일치(요청 ${chunk.length}, 응답 ${rows.length})`);
    }

    chunk.forEach((target, index) => {
      const row = rows[index];
      if (!row || row.code !== "success" || !isHttps(row.partner_url ?? "")) {
        failures.push(`${target.id}: ${row?.message ?? "partner_url 없음"}`);
        return;
      }
      store.links[target.id] = row.partner_url;
      saved += 1;
      console.log(`✓ ${target.id} → ${row.partner_url}`);
    });
  }

  if (dry) {
    console.log(`\n[dry] ${queue.length}건을 변환할 예정입니다. 실제 실행은 --dry 없이 다시 실행하세요.`);
    return;
  }

  store.generatedAt = new Date().toISOString();
  store.source = "travelpayouts";
  await saveStore(store);
  console.log(`\n저장: ${STORE} (성공 ${saved}건 / 실패 ${failures.length}건)`);
  if (failures.length > 0) {
    console.error("\n실패 목록:");
    for (const line of failures) console.error(`  · ${line}`);
    console.error("\n실패한 대상은 기존 링크를 그대로 둡니다. 브랜드 미연결·검수 대기면 Travelpayouts 에서 연결 후 다시 실행하세요.");
    process.exit(1);
  }
}

if (setIndex !== -1) {
  const id = args[setIndex + 1];
  const url = args[setIndex + 2];
  if (!id || !url) fail('사용법: node scripts/affiliate/build-links.mjs --set <dealId> "https://..."');
  await setManual(id, url);
} else {
  await createLinks();
}
