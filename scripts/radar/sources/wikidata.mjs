/**
 * 위키데이터(CC0) 수집기.
 *
 * 인증키가 필요 없고, 항목의 사실(이름·좌표·지역·해발·홈페이지)만 읽는다.
 * 라이선스가 CC0 라서 화면에 출처만 적으면 되고, 별도 이용허락을 받을 필요가 없다.
 *
 * 쿼리는 클래스(산·사찰·해수욕장·박물관·관광지·축제·호수·폭포·국립공원)마다 하나씩 던지고,
 * `P131+`(상위 행정구역) 사슬을 17개 시도 QID와 맞춰 지역을 확정한다.
 */
import { categories } from "../lib/categories.mjs";
import { provinces, provinceByQid } from "../lib/provinces.mjs";

const ENDPOINT = "https://query.wikidata.org/sparql";
const USER_AGENT = "BIZAITO-TRAVEL-RADAR/1.0 (+https://travel.bizaito.com; support@travel.bizaito.com)";
const TIMEOUT_MS = 90_000;
const RETRY_DELAYS = [0, 3000, 9000];

const CLASSES = categories.filter((category) => category.qid);

function provinceValues() {
  return provinces.map((p) => `wd:${p.qid}`).join(" ");
}

function itemQuery(qid) {
  return `SELECT ?i ?iLabel ?coord ?prov
      (MIN(?elevValue) AS ?elev) (MAX(?sitelinkCount) AS ?sitelinks) (SAMPLE(?site) AS ?website)
      (SAMPLE(?enLabel) AS ?nameEn) WHERE {
    ?i wdt:P31/wdt:P279* wd:${qid} ; wdt:P17 wd:Q884 .
    OPTIONAL { ?i wdt:P625 ?coord }
    OPTIONAL { ?i wdt:P131+ ?prov . VALUES ?prov { ${provinceValues()} } }
    OPTIONAL { ?i wdt:P2044 ?elevValue }
    OPTIONAL { ?i wdt:P856 ?site }
    OPTIONAL { ?i wikibase:sitelinks ?sitelinkCount }
    OPTIONAL { ?i rdfs:label ?enLabel . FILTER(lang(?enLabel) = "en") }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "ko,en". }
  } GROUP BY ?i ?iLabel ?coord ?prov`;
}

async function sparql(query, { attempts = RETRY_DELAYS.length } = {}) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const delay = RETRY_DELAYS[attempt] ?? 0;
    if (delay) await new Promise((done) => setTimeout(done, delay));
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/sparql-results+json",
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": USER_AGENT,
        },
        body: new URLSearchParams({ query }).toString(),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const text = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status} ${text.slice(0, 180)}`);
      return JSON.parse(text);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError ?? new Error("wikidata: unknown failure");
}

/** `Point(126.98 37.56)` → { lng, lat } */
export function parsePoint(value) {
  const match = /^Point\(\s*(-?[\d.]+)\s+(-?[\d.]+)\s*\)$/.exec(value ?? "");
  if (!match) return null;
  const lng = Number(match[1]);
  const lat = Number(match[2]);
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;
  if (lat < 33 || lat > 39.5 || lng < 124 || lng > 132.5) return null;
  return { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
}

export function parseElevation(value) {
  if (!value) return null;
  const metres = Number(String(value).replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(metres) || metres <= 0 || metres > 3000) return null;
  return Math.round(metres);
}

/**
 * @returns {Promise<{items: Array, perCategory: Record<string, number>, failures: Array}>}
 */
export async function collectWikidata({ now = new Date(), only = null } = {}) {
  const items = [];
  const perCategory = {};
  const failures = [];
  const seen = new Set();

  for (const category of CLASSES) {
    if (only && !only.includes(category.code)) continue;
    const startedAt = Date.now();
    try {
      const data = await sparql(itemQuery(category.qid));
      const rows = data.results.bindings ?? [];
      let kept = 0;
      for (const row of rows) {
        const qid = row.i?.value.split("/").pop();
        const name = row.iLabel?.value?.trim();
        if (!qid || !name) continue;
        if (!/[\uAC00-\uD7A3]/.test(name)) continue; // 한국어 이름이 있는 항목만
        const province = provinceByQid.get(row.prov?.value.split("/").pop());
        const point = parsePoint(row.coord?.value);
        const id = `wd:${qid}`;
        if (seen.has(id)) continue;
        seen.add(id);
        items.push({
          id,
          source: "wikidata",
          sourceId: qid,
          category: category.code,
          name,
          nameEn: row.nameEn?.value?.trim() ?? "",
          province: province?.code ?? "",
          lat: point?.lat ?? null,
          lng: point?.lng ?? null,
          elevation: parseElevation(row.elev?.value),
          website: row.website?.value?.trim() ?? "",
          sitelinks: Number(row.sitelinks?.value ?? 0),
          sourceUrl: `https://www.wikidata.org/wiki/${qid}`,
          collectedAt: now.toISOString(),
        });
        kept += 1;
      }
      perCategory[category.code] = kept;
      console.log(`  위키데이터 ${category.code}: ${kept}건 (${Date.now() - startedAt}ms)`);
    } catch (error) {
      perCategory[category.code] = 0;
      failures.push({ source: "wikidata", category: category.code, reason: String(error.message ?? error).slice(0, 200) });
      console.warn(`  위키데이터 ${category.code} 실패: ${String(error.message ?? error).slice(0, 120)}`);
    }
    await new Promise((done) => setTimeout(done, 800));
  }

  return {
    status: failures.length === 0 ? "ok" : items.length > 0 ? "partial" : "failed",
    items,
    perCategory,
    failures,
    note: failures.length ? `${failures.length}개 분류 실패` : "",
  };
}
