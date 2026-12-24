#!/usr/bin/env node
/**
 * 🇯🇵 일본 여행 레이더 — 무키(API 키 0건) 공식 오픈데이터 수집기.
 *
 * 실행:  node scripts/travel-global/collect-jp.mjs
 * 출력:  src/data/travel-global/jp.json
 *
 * 원칙
 *  - 키가 필요한 API는 부르지 않는다(키 신청 0건).
 *  - 비상업 전용 소스(Open-Meteo·BOM·공개 Overpass 등)는 쓰지 않는다.
 *  - 실패한 출처는 status:"failed" 와 이유를 그대로 남긴다. 0건을 정상처럼 꾸미지 않는다.
 *  - 호출은 한 번씩, 저빈도. 이 스크립트는 하루 몇 번 돌려도 한도에 닿지 않는다.
 *
 * 출처(전부 무키 · 2026-12-19 실측 200)
 *  1. HeartRails Geo API            — 도도부현 47
 *  2. 도쿄도 오픈데이터 카탈로그(CKAN) — 관광 데이터셋·전체 건수
 *  3. 도쿄도 오픈 API               — 6개 자치구 관광 포인트 실데이터
 *  4. e-Gov 데이터 포털(CKAN)       — 運輸・観光 데이터셋
 *  5. 국토지리원 표고 API            — 산·전망지 표고 실측
 *  6. 기상청(JMA) 예보 JSON         — 도쿄·오사카·교토 3일 예보
 *  7. Wikidata (WDQS, CC0)          — 도쿄·오사카·교토 관광 항목
 *  8. Frankfurter (ECB)             — 엔→원 환율 스냅샷
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = join(HERE, "../../src/data/travel-global/jp.json");

const UA = "BIZAITO-TRAVEL-GLOBAL/1.0 (+https://travel.bizaito.com; support@travel.bizaito.com)";
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function request(url, { method = "GET", body = null, timeout = 45_000, attempts = 2 } = {}) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (attempt > 0) await sleep(1500 * attempt);
    try {
      const response = await fetch(url, {
        method,
        headers: {
          "User-Agent": UA,
          Accept: "application/json",
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(timeout),
      });
      const text = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status} ${text.slice(0, 120)}`);
      return JSON.parse(text);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError ?? new Error("request failed");
}

/* ── 1. HeartRails Geo API — 도도부현 47 ─────────────────────────────── */

const PREFECTURE_META = {
  北海道: ["홋카이도", "Hokkaido", "hokkaido"],
  青森県: ["아오모리현", "Aomori", "tohoku"],
  岩手県: ["이와테현", "Iwate", "tohoku"],
  宮城県: ["미야기현", "Miyagi", "tohoku"],
  秋田県: ["아키타현", "Akita", "tohoku"],
  山形県: ["야마가타현", "Yamagata", "tohoku"],
  福島県: ["후쿠시마현", "Fukushima", "tohoku"],
  茨城県: ["이바라키현", "Ibaraki", "kanto"],
  栃木県: ["도치기현", "Tochigi", "kanto"],
  群馬県: ["군마현", "Gunma", "kanto"],
  埼玉県: ["사이타마현", "Saitama", "kanto"],
  千葉県: ["지바현", "Chiba", "kanto"],
  東京都: ["도쿄도", "Tokyo", "kanto"],
  神奈川県: ["가나가와현", "Kanagawa", "kanto"],
  新潟県: ["니가타현", "Niigata", "chubu"],
  富山県: ["도야마현", "Toyama", "chubu"],
  石川県: ["이시카와현", "Ishikawa", "chubu"],
  福井県: ["후쿠이현", "Fukui", "chubu"],
  山梨県: ["야마나시현", "Yamanashi", "chubu"],
  長野県: ["나가노현", "Nagano", "chubu"],
  岐阜県: ["기후현", "Gifu", "chubu"],
  静岡県: ["시즈오카현", "Shizuoka", "chubu"],
  愛知県: ["아이치현", "Aichi", "chubu"],
  三重県: ["미에현", "Mie", "kansai"],
  滋賀県: ["시가현", "Shiga", "kansai"],
  京都府: ["교토부", "Kyoto", "kansai"],
  大阪府: ["오사카부", "Osaka", "kansai"],
  兵庫県: ["효고현", "Hyogo", "kansai"],
  奈良県: ["나라현", "Nara", "kansai"],
  和歌山県: ["와카야마현", "Wakayama", "kansai"],
  鳥取県: ["돗토리현", "Tottori", "chugoku"],
  島根県: ["시마네현", "Shimane", "chugoku"],
  岡山県: ["오카야마현", "Okayama", "chugoku"],
  広島県: ["히로시마현", "Hiroshima", "chugoku"],
  山口県: ["야마구치현", "Yamaguchi", "chugoku"],
  徳島県: ["도쿠시마현", "Tokushima", "shikoku"],
  香川県: ["가가와현", "Kagawa", "shikoku"],
  愛媛県: ["에히메현", "Ehime", "shikoku"],
  高知県: ["고치현", "Kochi", "shikoku"],
  福岡県: ["후쿠오카현", "Fukuoka", "kyushu"],
  佐賀県: ["사가현", "Saga", "kyushu"],
  長崎県: ["나가사키현", "Nagasaki", "kyushu"],
  熊本県: ["구마모토현", "Kumamoto", "kyushu"],
  大分県: ["오이타현", "Oita", "kyushu"],
  宮崎県: ["미야자키현", "Miyazaki", "kyushu"],
  鹿児島県: ["가고시마현", "Kagoshima", "kyushu"],
  沖縄県: ["오키나와현", "Okinawa", "kyushu"],
};

async function collectPrefectures() {
  const data = await request("https://geoapi.heartrails.com/api/json?method=getPrefectures");
  const list = data?.response?.prefecture;
  if (!Array.isArray(list) || list.length === 0) throw new Error("prefecture 목록이 비어 있음");
  return list.map((ja) => {
    const meta = PREFECTURE_META[ja] ?? [ja, ja, "other"];
    return { ja, ko: meta[0], en: meta[1], region: meta[2] };
  });
}

/* ── 2. 도쿄도 오픈데이터 카탈로그 (CKAN) ─────────────────────────────── */

const TOKYO_CKAN = "https://catalog.data.metro.tokyo.lg.jp/api/3/action/package_search";

async function collectTokyoCatalog() {
  const total = await request(`${TOKYO_CKAN}?rows=0`);
  const tourism = await request(
    `${TOKYO_CKAN}?q=${encodeURIComponent("観光")}&rows=12&sort=${encodeURIComponent("metadata_modified desc")}`,
  );
  const rows = tourism?.result?.results ?? [];
  return {
    total: Number(total?.result?.count ?? 0),
    tourismCount: Number(tourism?.result?.count ?? 0),
    datasets: rows.map((row) => ({
      id: String(row.name ?? ""),
      title: String(row.title ?? "").trim(),
      org: String(row.organization?.title ?? "").trim(),
      modified: String(row.metadata_modified ?? "").slice(0, 10),
      license: String(row.license_title ?? "").trim(),
      url: `https://catalog.data.metro.tokyo.lg.jp/dataset/${row.name}`,
    })),
  };
}

/* ── 3. 도쿄도 오픈 API — 자치구 관광 포인트 6종 ──────────────────────── */

const TOKYO_APIS = [
  { id: "shinagawa", ward: "시나가와구", wardJa: "品川区", title: "観光情報（しながわ百景）", api: "t131091d0000000005-4af9620e400997ec177143dc56f968ae-0" },
  { id: "koto", ward: "고토구", wardJa: "江東区", title: "観光施設一覧", api: "t131083d0000000016-889836f1e591ac6d86a7566fcae77e85-0" },
  { id: "nerima", ward: "네리마구", wardJa: "練馬区", title: "区内観光施設", api: "t131202d0000000038-ed406f984ccbaa3191abde6020775e3c-0" },
  { id: "hachijo", ward: "하치조마치", wardJa: "八丈町", title: "八丈島の主な観光スポット一覧", api: "t134015d0000000002-eb58e8bae4d58a7ccf91c53ce2d6ec5a-0" },
  { id: "higashimurayama", ward: "히가시무라야마시", wardJa: "東村山市", title: "東村山市観光ポイント一覧", api: "t132136d3100000034-d80f2a5be5ff8613357ab8561f1829cd-0" },
  { id: "shinjuku", ward: "신주쿠구", wardJa: "新宿区", title: "新宿区の観光スポット一覧", api: "t131041d0000000007-9580a746a0b4aef2ede7c7364dd7bc97-0" },
];

function num(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function pickText(row, keys) {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return "";
}

function normalizeTokyoPoint(row, api) {
  const name = pickText(row, ["名称", "観光スポット名称", "観光ポイント_名称"]);
  if (!name) return null;
  const nameEn = pickText(row, ["名称_英語", "名称(英語)", "観光ポイント_名称（英字）"]);
  const lat = num(row["緯度"] ?? row["観光ポイント_緯度"]);
  const lng = num(row["経度"] ?? row["観光ポイント_経度"]);
  const address = pickText(row, ["住所", "所在地"]);
  const desc = pickText(row, ["説明(日本語)", "説明", "観光ポイント_説明"]);
  const descEn = pickText(row, ["説明(英語)", "説明_英語"]);
  const url = pickText(row, ["ホームページアドレス", "URL", "八丈町ホームページ記載", "観光ポイント_画像"]);
  const category = pickText(row, ["カテゴリ", "ジャンル", "大分類"]);
  return {
    id: `tokyo-${api.id}-${row.row ?? name}`,
    name,
    nameEn,
    ward: api.ward,
    wardJa: api.wardJa,
    category,
    address,
    lat,
    lng,
    desc: desc.slice(0, 220),
    descEn: descEn.slice(0, 220),
    url: /^https?:\/\//.test(url) ? url : "",
    datasetTitle: api.title,
  };
}

async function collectTokyoPoints() {
  const points = [];
  const perDataset = {};
  const failures = [];
  for (const api of TOKYO_APIS) {
    try {
      const url = `https://service.api.metro.tokyo.lg.jp/api/${api.api}/json?limit=500&offset=0`;
      const data = await request(url, { method: "POST", body: {} });
      const hits = data?.hits ?? [];
      let kept = 0;
      for (const row of hits) {
        const point = normalizeTokyoPoint(row, api);
        if (!point) continue;
        points.push(point);
        kept += 1;
      }
      perDataset[api.id] = { title: api.title, ward: api.ward, total: Number(data?.total ?? hits.length), kept };
      await sleep(400);
    } catch (error) {
      failures.push({ id: api.id, reason: String(error?.message ?? error).slice(0, 160) });
    }
  }
  if (points.length === 0) throw new Error(failures.map((f) => f.reason).join(" / ") || "관광 포인트 0건");
  return { points, perDataset, failures };
}

/* ── 4. e-Gov 데이터 포털 (CKAN) ──────────────────────────────────────── */

const EGOV_API = "https://data.e-gov.go.jp/data/api/action/package_search";

async function collectEgov() {
  const total = await request(`${EGOV_API}?rows=0`);
  const tourism = await request(
    `${EGOV_API}?q=${encodeURIComponent("運輸・観光")}&rows=12&sort=${encodeURIComponent("metadata_modified desc")}`,
  );
  const rows = tourism?.result?.results ?? [];
  return {
    total: Number(total?.result?.count ?? 0),
    tourismCount: Number(tourism?.result?.count ?? 0),
    datasets: rows.map((row) => ({
      id: String(row.name ?? ""),
      title: String(row.title ?? "").trim(),
      org: String(row.organization?.title ?? "").trim(),
      modified: String(row.metadata_modified ?? "").slice(0, 10),
      url: `https://data.e-gov.go.jp/data/dataset/${row.name}`,
    })),
  };
}

/* ── 5. 국토지리원 표고 API — 산 12곳 ─────────────────────────────────── */

const MOUNTAINS = [
  { id: "fuji", qid: "Q39231", ja: "富士山", ko: "후지산", en: "Mount Fuji", lat: 35.36056, lng: 138.7275 },
  { id: "takao", qid: "Q1329959", ja: "高尾山", ko: "다카오산", en: "Mount Takao", lat: 35.62528, lng: 139.24361 },
  { id: "tsukuba", qid: "Q1754619", ja: "筑波山", ko: "쓰쿠바산", en: "Mount Tsukuba", lat: 36.22581, lng: 140.105 },
  { id: "aso", qid: "Q733710", ja: "阿蘇山", ko: "아소산", en: "Mount Aso", lat: 32.885, lng: 131.10417 },
  { id: "yari", qid: "Q2592686", ja: "槍ヶ岳", ko: "야리가다케", en: "Mount Yari", lat: 36.34194, lng: 137.6475 },
  { id: "tate", qid: "Q2977103", ja: "立山", ko: "다테야마", en: "Mount Tate", lat: 36.57583, lng: 137.61972 },
  { id: "rokko", qid: "Q462120", ja: "六甲山", ko: "롯코산", en: "Mount Rokkō", lat: 34.77778, lng: 135.26389 },
  { id: "asama", qid: "Q242730", ja: "浅間山", ko: "아사마산", en: "Mount Asama", lat: 36.4, lng: 138.51667 },
  { id: "misen", qid: "Q3109237", ja: "弥山", ko: "미센산", en: "Mount Misen", lat: 34.27972, lng: 132.31972 },
  { id: "sakurajima", qid: "Q128841", ja: "桜島", ko: "사쿠라지마", en: "Sakurajima", lat: 31.58056, lng: 130.65806 },
  { id: "asahidake", qid: "Q1157658", ja: "旭岳", ko: "아사히다케", en: "Asahidake", lat: 43.66333, lng: 142.85417 },
  { id: "ishizuchi", qid: "Q2744214", ja: "石鎚山", ko: "이시즈치산", en: "Mount Ishizuchi", lat: 33.76667, lng: 133.11667 },
];

async function collectMountains() {
  const out = [];
  const failures = [];
  for (const m of MOUNTAINS) {
    try {
      const url = `https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon=${m.lng}&lat=${m.lat}&outtype=JSON`;
      const data = await request(url, { timeout: 20_000 });
      const elevation = num(data?.elevation);
      if (elevation === null) throw new Error("elevation 없음");
      out.push({
        ...m,
        elevation: Math.round(elevation * 10) / 10,
        hsrc: String(data?.hsrc ?? ""),
        sourceUrl: `https://maps.gsi.go.jp/#15/${m.lat}/${m.lng}/`,
      });
      await sleep(350);
    } catch (error) {
      failures.push({ id: m.id, reason: String(error?.message ?? error).slice(0, 120) });
    }
  }
  if (out.length === 0) throw new Error("표고 0건");
  return { mountains: out, failures };
}

/* ── 6. 기상청(JMA) 예보 JSON — 도쿄·오사카·교토 ──────────────────────── */

const JMA_CITIES = [
  { cityId: "tokyo", code: "130000", ko: "도쿄", en: "Tokyo" },
  { cityId: "osaka", code: "270000", ko: "오사카", en: "Osaka" },
  { cityId: "kyoto", code: "260000", ko: "교토", en: "Kyoto" },
];

const JMA_KO = [
  ["雪か雨", "눈 또는 비"], ["雨か雪", "비 또는 눈"],
  ["晴れ", "맑음"], ["くもり", "흐림"], ["雨", "비"], ["雪", "눈"],
  ["時々", "때때로"], ["のち", "이후"], ["一時", "한때"], ["夕方", "저녁"],
  ["夜遅く", "밤늦게"], ["夜", "밤"], ["朝", "아침"], ["日中", "낮"],
  ["所により", "일부 지역"], ["から", "부터"], ["雷", "천둥"], ["強く", "강하게"],
];
const JMA_EN = [
  ["雪か雨", "snow or rain"], ["雨か雪", "rain or snow"],
  ["晴れ", "sunny"], ["くもり", "cloudy"], ["雨", "rain"], ["雪", "snow"],
  ["時々", "at times"], ["のち", "then"], ["一時", "briefly"], ["夕方", "evening"],
  ["夜遅く", "late night"], ["夜", "night"], ["朝", "morning"], ["日中", "daytime"],
  ["所により", "some areas"], ["から", "from"], ["雷", "thunder"], ["強く", "strong"],
];

function translateWeather(text, table) {
  let out = String(text ?? "");
  for (const [ja, word] of table) out = out.split(ja).join(` ${word} `);
  return out.replace(/\s+/g, " ").trim();
}

function parseJma(json, city) {
  const block0 = json[0];
  const series = block0?.timeSeries ?? [];
  const weatherSeries = series[0];
  const weatherArea = weatherSeries?.areas?.[0];
  const dates = weatherSeries?.timeDefines ?? [];
  const weathers = dates.map((time, i) => {
    const raw = weatherArea?.weathers?.[i] ?? "";
    return {
      date: String(time).slice(0, 10),
      weather: raw,
      weatherKo: translateWeather(raw, JMA_KO),
      weatherEn: translateWeather(raw, JMA_EN),
      code: weatherArea?.weatherCodes?.[i] ?? "",
    };
  });
  const popSeries = series[1];
  const pops = (popSeries?.timeDefines ?? []).map((time, i) => ({
    time: String(time),
    pop: popSeries?.areas?.[0]?.pops?.[i] ?? "",
  }));
  const tempSeries = series[2];
  const temps = (tempSeries?.timeDefines ?? []).map((time, i) => ({
    time: String(time),
    temp: tempSeries?.areas?.[0]?.temps?.[i] ?? "",
  }));
  return {
    cityId: city.cityId,
    code: city.code,
    ko: city.ko,
    en: city.en,
    area: weatherArea?.area?.name ?? "",
    office: block0?.publishingOffice ?? "",
    reportDatetime: block0?.reportDatetime ?? "",
    weathers,
    pops,
    temps,
  };
}

async function collectWeather() {
  const out = [];
  const failures = [];
  for (const city of JMA_CITIES) {
    try {
      const data = await request(`https://www.jma.go.jp/bosai/forecast/data/forecast/${city.code}.json`, {
        timeout: 25_000,
      });
      out.push(parseJma(data, city));
      await sleep(400);
    } catch (error) {
      failures.push({ id: city.cityId, reason: String(error?.message ?? error).slice(0, 120) });
    }
  }
  if (out.length === 0) throw new Error("예보 0건");
  return { weather: out, failures };
}

/* ── 7. Wikidata (WDQS, CC0) — 도쿄·오사카·교토 관광 항목 ─────────────── */

const WDQS = "https://query.wikidata.org/sparql";
const WD_CLASSES = [
  "Q570116", "Q5393308", "Q845945", "Q33506", "Q22698", "Q8502", "Q177380", "Q23413", "Q43501",
  "Q1440300", "Q1081138", "Q15835", "Q92026", "Q514480", "Q1068623", "Q1440476", "Q2319498",
  "Q11166728", "Q1798641", "Q120680118", "Q175288", "Q11438310", "Q18543139", "Q55491", "Q55488",
  "Q11670533", "Q1147171", "Q11482300", "Q5327369", "Q740326", "Q2416723", "Q66364404",
];

const WD_AREAS = [
  { cityId: "tokyo", ko: "도쿄", en: "Tokyo", center: "Point(139.70 35.68)", radius: "45" },
  { cityId: "osaka", ko: "오사카", en: "Osaka", center: "Point(135.50 34.69)", radius: "24" },
  { cityId: "kyoto", ko: "교토", en: "Kyoto", center: "Point(135.77 35.01)", radius: "22" },
];

function wikidataQuery(area) {
  const classes = WD_CLASSES.map((qid) => `wd:${qid}`).join(" ");
  return `SELECT DISTINCT ?i ?iLabel ?coord ?sl WHERE {
  SERVICE wikibase:around {
    ?i wdt:P625 ?coord .
    bd:serviceParam wikibase:center "${area.center}"^^geo:wktLiteral .
    bd:serviceParam wikibase:radius "${area.radius}" .
    bd:serviceParam wikibase:limit "3000" .
  }
  ?i wdt:P31 ?class ; wikibase:sitelinks ?sl .
  VALUES ?class { ${classes} }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "ja,en,ko". }
} ORDER BY DESC(?sl) LIMIT 60`;
}

function parsePoint(value) {
  const match = /^Point\(\s*(-?[\d.]+)\s+(-?[\d.]+)\s*\)$/.exec(String(value ?? ""));
  if (!match) return null;
  const lng = Number(match[1]);
  const lat = Number(match[2]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < 20 || lat > 46 || lng < 122 || lng > 154) return null;
  return { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
}

async function collectWikidata() {
  const out = {};
  const failures = [];
  for (const area of WD_AREAS) {
    try {
      const query = wikidataQuery(area);
      const response = await fetch(WDQS, {
        method: "POST",
        headers: {
          Accept: "application/sparql-results+json",
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": UA,
        },
        body: new URLSearchParams({ query }).toString(),
        signal: AbortSignal.timeout(60_000),
      });
      const text = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status} ${text.slice(0, 120)}`);
      const data = JSON.parse(text);
      const seen = new Set();
      const items = [];
      for (const row of data?.results?.bindings ?? []) {
        const qid = String(row.i?.value ?? "").split("/").pop();
        const name = String(row.iLabel?.value ?? "").trim();
        const point = parsePoint(row.coord?.value);
        if (!qid || !name || !point || seen.has(qid)) continue;
        if (name.endsWith("駅")) continue; // 철도역은 관광 포인트에서 뺀다
        seen.add(qid);
        items.push({
          qid,
          name,
          lat: point.lat,
          lng: point.lng,
          sitelinks: Number(row.sl?.value ?? 0),
          sourceUrl: `https://www.wikidata.org/wiki/${qid}`,
        });
      }
      out[area.cityId] = items.slice(0, 40);
      await sleep(1200);
    } catch (error) {
      failures.push({ id: area.cityId, reason: String(error?.message ?? error).slice(0, 160) });
      out[area.cityId] = [];
    }
  }
  const total = Object.values(out).reduce((sum, list) => sum + list.length, 0);
  if (total === 0) throw new Error(failures.map((f) => f.reason).join(" / ") || "위키데이터 0건");
  return { wikidata: out, failures };
}

/* ── 8. Frankfurter — 엔→원 환율 스냅샷 ──────────────────────────────── */

async function collectRate() {
  const data = await request("https://api.frankfurter.dev/v1/latest?base=JPY&symbols=KRW,USD");
  const krw = Number(data?.rates?.KRW);
  if (!Number.isFinite(krw) || krw <= 0) throw new Error("환율 없음");
  return {
    base: "JPY",
    krw: Math.round(krw * 10000) / 10000,
    usd: Number(data?.rates?.USD ?? 0),
    date: String(data?.date ?? ""),
    source: "Frankfurter (ECB reference rate)",
    sourceUrl: "https://frankfurter.dev/",
  };
}

/* ── 실행 ─────────────────────────────────────────────────────────────── */

const now = new Date().toISOString();
const sources = [];
const failures = [];
let prefectures = [];
let tokyoCatalog = { total: 0, tourismCount: 0, datasets: [] };
let tokyoPoints = { points: [], perDataset: {}, failures: [] };
let egov = { total: 0, tourismCount: 0, datasets: [] };
let mountains = { mountains: [], failures: [] };
let weather = { weather: [], failures: [] };
let wikidata = { wikidata: { tokyo: [], osaka: [], kyoto: [] }, failures: [] };
let rate = null;

async function step(id, label, fn) {
  try {
    return await fn();
  } catch (error) {
    failures.push({ id, reason: String(error?.message ?? error).slice(0, 200) });
    console.warn(`  ✗ ${label}: ${String(error?.message ?? error).slice(0, 160)}`);
    return null;
  }
}

console.log("🇯🇵 일본 여행 레이더 — 무키 공식 오픈데이터 수집 시작");

prefectures = (await step("heartrails", "HeartRails 도도부현", collectPrefectures)) ?? [];
tokyoCatalog = (await step("tokyo-ckan", "도쿄도 CKAN", collectTokyoCatalog)) ?? tokyoCatalog;
tokyoPoints = (await step("tokyo-api", "도쿄도 오픈 API", collectTokyoPoints)) ?? tokyoPoints;
egov = (await step("egov", "e-Gov CKAN", collectEgov)) ?? egov;
mountains = (await step("gsi", "국토지리원 표고", collectMountains)) ?? mountains;
weather = (await step("jma", "기상청 예보", collectWeather)) ?? weather;
wikidata = (await step("wikidata", "Wikidata", collectWikidata)) ?? wikidata;
rate = await step("frankfurter", "Frankfurter 환율", collectRate);

const wikidataCount = Object.values(wikidata.wikidata).reduce((sum, list) => sum + list.length, 0);
const pointsWithCoords = tokyoPoints.points.filter((p) => p.lat !== null && p.lng !== null).length;

sources.push(
  {
    id: "heartrails",
    name: "HeartRails Geo API",
    url: "https://geoapi.heartrails.com/api/api.html",
    license: "出典：「位置参照情報ダウンロードサービス」（国土交通省）を加工して作成",
    status: prefectures.length === 47 ? "ok" : prefectures.length > 0 ? "partial" : "failed",
    count: prefectures.length,
  },
  {
    id: "tokyo-ckan",
    name: "도쿄도 오픈데이터 카탈로그 (CKAN)",
    url: "https://catalog.data.metro.tokyo.lg.jp/",
    license: "CC BY 4.0 (クリエイティブ・コモンズ 表示)",
    status: tokyoCatalog.total > 0 ? "ok" : "failed",
    count: tokyoCatalog.total,
    note: `관광 검색 ${tokyoCatalog.tourismCount.toLocaleString("ko-KR")}건 · 표시 ${tokyoCatalog.datasets.length}건`,
  },
  {
    id: "tokyo-api",
    name: "도쿄도 오픈 API",
    url: "https://portal.data.metro.tokyo.lg.jp/opendata-api/",
    license: "CC BY 4.0 (東京都オープンデータ)",
    status: tokyoPoints.points.length > 0 ? (tokyoPoints.failures.length ? "partial" : "ok") : "failed",
    count: tokyoPoints.points.length,
    note: `자치구 ${Object.keys(tokyoPoints.perDataset).length}곳 · 좌표 있음 ${pointsWithCoords}건`,
  },
  {
    id: "egov",
    name: "e-Gov 데이터 포털 (CKAN)",
    url: "https://data.e-gov.go.jp/data/",
    license: "오픈데이터 이용규약(정부표준이용규약)",
    status: egov.total > 0 ? "ok" : "failed",
    count: egov.total,
    note: `運輸・観光 검색 ${egov.tourismCount.toLocaleString("ko-KR")}건 · 표시 ${egov.datasets.length}건`,
  },
  {
    id: "gsi",
    name: "국토지리원 표고 API",
    url: "https://maps.gsi.go.jp/development/ichiran.html",
    license: "出典：国土地理院",
    status: mountains.mountains.length > 0 ? (mountains.failures.length ? "partial" : "ok") : "failed",
    count: mountains.mountains.length,
  },
  {
    id: "jma",
    name: "기상청(JMA) 예보 JSON",
    url: "https://www.jma.go.jp/bosai/forecast/",
    license: "出典：気象庁",
    status: weather.weather.length > 0 ? (weather.failures.length ? "partial" : "ok") : "failed",
    count: weather.weather.length,
  },
  {
    id: "wikidata",
    name: "Wikidata (WDQS)",
    url: "https://www.wikidata.org/",
    license: "Data from Wikidata (CC0)",
    status: wikidataCount > 0 ? (wikidata.failures.length ? "partial" : "ok") : "failed",
    count: wikidataCount,
    note: `도쿄 ${wikidata.wikidata.tokyo.length} · 오사카 ${wikidata.wikidata.osaka.length} · 교토 ${wikidata.wikidata.kyoto.length}`,
  },
  {
    id: "frankfurter",
    name: "Frankfurter (ECB 기준환율)",
    url: "https://frankfurter.dev/",
    license: "ECB reference rate",
    status: rate ? "ok" : "failed",
    count: rate ? 1 : 0,
  },
);

const snapshot = {
  version: 1,
  generatedAt: now,
  stats: {
    prefectures: prefectures.length,
    tokyoPoints: tokyoPoints.points.length,
    tokyoPointsWithCoords: pointsWithCoords,
    tokyoDatasetsTotal: tokyoCatalog.total,
    tokyoTourismDatasets: tokyoCatalog.tourismCount,
    egovDatasetsTotal: egov.total,
    egovTourismDatasets: egov.tourismCount,
    wikidata: wikidataCount,
    wikidataByCity: {
      tokyo: wikidata.wikidata.tokyo.length,
      osaka: wikidata.wikidata.osaka.length,
      kyoto: wikidata.wikidata.kyoto.length,
    },
    mountains: mountains.mountains.length,
    weatherCities: weather.weather.length,
    sourcesOk: sources.filter((s) => s.status === "ok").length,
    sourcesTotal: sources.length,
  },
  sources,
  prefectures,
  points: tokyoPoints.points,
  perDataset: tokyoPoints.perDataset,
  datasets: { tokyo: tokyoCatalog.datasets, egov: egov.datasets },
  mountains: mountains.mountains,
  weather: weather.weather,
  wikidata: wikidata.wikidata,
  rate,
  failures,
  attribution: [
    {
      id: "tokyo",
      ko: "출처: 도쿄도 오픈데이터 카탈로그·도쿄도 오픈 API (CC BY 4.0)",
      en: "Source: Tokyo Metropolitan Open Data Catalog & Open API (CC BY 4.0)",
      url: "https://portal.data.metro.tokyo.lg.jp/opendata-api/",
    },
    {
      id: "egov",
      ko: "출처: e-Gov 데이터 포털 (정부표준이용규약)",
      en: "Source: e-Gov Data Portal (Japanese Government Standard Terms)",
      url: "https://data.e-gov.go.jp/data/",
    },
    {
      id: "gsi",
      ko: "출처: 국토지리원 표고 API — 出典：国土地理院",
      en: "Source: Geospatial Information Authority of Japan (GSI) elevation API",
      url: "https://maps.gsi.go.jp/development/ichiran.html",
    },
    {
      id: "jma",
      ko: "출처: 기상청(気象庁) 예보 JSON",
      en: "Source: Japan Meteorological Agency (JMA) forecast JSON",
      url: "https://www.jma.go.jp/bosai/forecast/",
    },
    {
      id: "heartrails",
      ko: "출처: HeartRails Geo API — 「位置参照情報ダウンロードサービス」（国土交通省）を加工して作成",
      en: "Source: HeartRails Geo API, based on MLIT Location Reference Information",
      url: "https://geoapi.heartrails.com/api/api.html",
    },
    {
      id: "wikidata",
      ko: "Data from Wikidata (CC0)",
      en: "Data from Wikidata (CC0)",
      url: "https://www.wikidata.org/",
    },
    {
      id: "frankfurter",
      ko: "환율: Frankfurter (ECB reference rate)",
      en: "Exchange rate: Frankfurter (ECB reference rate)",
      url: "https://frankfurter.dev/",
    },
  ],
};

mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, `${JSON.stringify(snapshot, null, 2)}\n`);

console.log("— 요약 —");
for (const s of sources) console.log(`  ${s.status === "ok" ? "✓" : s.status === "partial" ? "△" : "✗"} ${s.name}: ${s.count}`);
console.log(`  저장: ${OUT_FILE} (${(JSON.stringify(snapshot).length / 1024).toFixed(1)} KB)`);
if (failures.length) console.log("  실패:", failures.map((f) => `${f.id}(${f.reason.slice(0, 60)})`).join(" · "));
