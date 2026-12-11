/**
 * 고캠핑 캠핑장 정보(한국관광공사) 수집기.
 *
 * `https://apis.data.go.kr/B551011/GoCamping/basedList` — 전국 야영장 약 3,100건.
 * 하루 1,000회 제한 안에서 100건씩 32쪽을 받아 전국을 한 번에 채운다.
 * 인증키(`GOCAMPING_SERVICE_KEY`)가 없으면 요청하지 않고 `key_missing` 으로 끝낸다.
 */
import { dataGoKrItems, dataGoKrTotal, fetchJson } from "../lib/http.mjs";
import { provinces } from "../lib/provinces.mjs";

const BASE = "https://apis.data.go.kr/B551011/GoCamping";

const provinceByDoName = new Map(
  provinces.flatMap((p) => [
    [p.ko, p.code],
    [p.short, p.code],
    [p.ko.replace(/특별자치도|특별자치시|특별시|광역시|도$/, ""), p.code],
  ]),
);

function provinceCodeOf(doName) {
  const name = String(doName ?? "").trim();
  if (!name) return "";
  if (provinceByDoName.has(name)) return provinceByDoName.get(name);
  for (const [key, code] of provinceByDoName) {
    if (key && name.startsWith(key)) return code;
  }
  return "";
}

function parseCoord(x, y) {
  const lng = Number(x);
  const lat = Number(y);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 || lng === 0) return null;
  if (lat < 33 || lat > 39.5 || lng < 124 || lng > 132.5) return null;
  return { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
}

export async function collectGoCamping({ key, now = new Date(), log = () => {}, maxPages = 40 }) {
  if (!key) {
    return { status: "key_missing", items: [], note: "GOCAMPING_SERVICE_KEY 없음 — 인증키를 넣으면 매일 자동 수집", calls: 0 };
  }
  const items = [];
  let calls = 0;
  let total = 0;

  for (let page = 1; page <= maxPages; page += 1) {
    const url = `${BASE}/basedList?serviceKey=${encodeURIComponent(key)}&${new URLSearchParams({
      numOfRows: "100",
      pageNo: String(page),
      MobileOS: "ETC",
      MobileApp: "BIZAITOTRIP",
      _type: "json",
    })}`;
    const payload = await fetchJson(url);
    calls += 1;
    total = dataGoKrTotal(payload) || total;
    const rows = dataGoKrItems(payload);
    if (rows.length === 0) break;
    for (const row of rows) {
      const point = parseCoord(row.mapX, row.mapY);
      items.push({
        id: `camp:${row.contentId}`,
        source: "gocamping",
        sourceId: String(row.contentId),
        category: "camp",
        name: String(row.facltNm ?? "").trim(),
        nameEn: "",
        province: provinceCodeOf(row.doNm),
        lat: point?.lat ?? null,
        lng: point?.lng ?? null,
        elevation: null,
        website: String(row.resveUrl ?? "").trim(),
        sitelinks: 0,
        address: [row.addr1, row.addr2].filter(Boolean).join(" ").trim(),
        tel: String(row.tel ?? "").trim(),
        feature: String(row.lineIntro ?? row.intro ?? "").trim(),
        sourceUrl: "https://www.gocamping.or.kr/",
        collectedAt: now.toISOString(),
      });
    }
    if (rows.length < 100) break;
  }
  log(`  고캠핑 ${items.length}건 (전체 ${total}건, 호출 ${calls}회)`);
  return { status: "ok", items, calls, note: `호출 ${calls}회 · 전체 ${total}건 중 ${items.length}건` };
}

export { provinceCodeOf };
