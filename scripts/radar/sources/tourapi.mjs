/**
 * 한국관광공사 TourAPI 4.0 (KorService2) 수집기.
 *
 * data.go.kr 개발계정은 **하루 1,000회** 호출 제한이 있어, 한 번에 전국을 다 받지 않는다.
 * - 매일: ① 앞으로 90일 축제(searchFestival2) ② 시도 2곳을 돌아가며(9일 주기) 지역기반 목록
 * 하루 호출은 30회 안쪽으로 유지하고, 쌓인 결과는 이전 스냅샷과 합쳐 9일에 전국을 한 바퀴 채운다.
 *
 * 인증키(`TOURAPI_SERVICE_KEY`)가 없으면 아무 것도 요청하지 않고 `key_missing` 으로 끝낸다.
 */
import { dataGoKrItems, dataGoKrTotal, fetchJson } from "../lib/http.mjs";
import { provinces } from "../lib/provinces.mjs";

const BASE = "https://apis.data.go.kr/B551011/KorService2";

/** areaCode → 시도 코드 (TourAPI 법정동 시도 코드) */
export const areaCodes = {
  1: "seoul",
  2: "incheon",
  3: "daejeon",
  4: "daegu",
  5: "gwangju",
  6: "busan",
  7: "ulsan",
  8: "sejong",
  31: "gyeonggi",
  32: "gangwon",
  33: "chungbuk",
  34: "chungnam",
  35: "gyeongbuk",
  36: "gyeongnam",
  37: "jeonbuk",
  38: "jeonnam",
  39: "jeju",
};

/** contentTypeId → 레이더 분류 */
export const contentTypeToCategory = {
  12: "attraction", // 관광지
  14: "museum", // 문화시설
  15: "festival", // 축제·공연
  25: "attraction", // 여행코스
  28: "attraction", // 레포츠
  38: "attraction", // 쇼핑
};

function parseCoord(mapx, mapy) {
  const lng = Number(mapx);
  const lat = Number(mapy);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 || lng === 0) return null;
  if (lat < 33 || lat > 39.5 || lng < 124 || lng > 132.5) return null;
  return { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
}

function normalise(row, { category, provinceCode, now }) {
  const point = parseCoord(row.mapx, row.mapy);
  const id = `tour:${row.contentid}`;
  return {
    id,
    source: "tourapi",
    sourceId: String(row.contentid),
    category: category ?? contentTypeToCategory[Number(row.contenttypeid)] ?? "attraction",
    name: String(row.title ?? "").trim(),
    nameEn: "",
    province: provinceCode ?? areaCodes[Number(row.areacode)] ?? "",
    lat: point?.lat ?? null,
    lng: point?.lng ?? null,
    elevation: null,
    website: "",
    sitelinks: 0,
    address: String(row.addr1 ?? "").trim(),
    tel: String(row.tel ?? "").trim(),
    period: row.eventstartdate
      ? `${String(row.eventstartdate).slice(0, 4)}-${String(row.eventstartdate).slice(4, 6)}-${String(row.eventstartdate).slice(6, 8)} ~ ${String(row.eventenddate ?? "").slice(0, 4)}-${String(row.eventenddate ?? "").slice(4, 6)}-${String(row.eventenddate ?? "").slice(6, 8)}`
      : "",
    sourceUrl: "https://korean.visitkorea.or.kr/",
    collectedAt: now.toISOString(),
  };
}

/** 오늘 수집할 시도 2곳 — 날짜로 9일 주기를 돌린다. */
export function rotationFor(now) {
  const list = Object.entries(areaCodes);
  const dayIndex = Math.floor(now.getTime() / 86_400_000);
  const start = (dayIndex * 2) % list.length;
  return [list[start], list[(start + 1) % list.length]];
}

export async function collectTourApi({ key, now = new Date(), log = () => {} }) {
  if (!key) {
    return { status: "key_missing", items: [], note: "TOURAPI_SERVICE_KEY 없음 — 인증키를 넣으면 매일 자동 수집", calls: 0 };
  }
  const items = [];
  let calls = 0;
  const common = { MobileOS: "ETC", MobileApp: "BIZAITOTRIP", _type: "json", numOfRows: "100" };

  // ① 앞으로 90일 축제
  const today = new Date(now.getTime() + 9 * 3600_000).toISOString().slice(0, 10).replace(/-/g, "");
  for (let page = 1; page <= 3; page += 1) {
    const url = `${BASE}/searchFestival2?serviceKey=${encodeURIComponent(key)}&${new URLSearchParams({
      ...common,
      pageNo: String(page),
      eventStartDate: today,
    })}`;
    const payload = await fetchJson(url);
    calls += 1;
    const rows = dataGoKrItems(payload);
    for (const row of rows) items.push(normalise(row, { category: "festival", now }));
    log(`  TourAPI 축제 ${page}쪽 ${rows.length}건 (전체 ${dataGoKrTotal(payload)}건)`);
    if (rows.length < 100) break;
  }

  // ② 시도 2곳 지역기반 목록(관광지·문화시설·레포츠·쇼핑)
  for (const [areaCode, provinceCode] of rotationFor(now)) {
    for (const contentTypeId of Object.keys(contentTypeToCategory)) {
      for (let page = 1; page <= 2; page += 1) {
        const url = `${BASE}/areaBasedList2?serviceKey=${encodeURIComponent(key)}&${new URLSearchParams({
          ...common,
          pageNo: String(page),
          areaCode: String(areaCode),
          contentTypeId: String(contentTypeId),
          arrange: "C",
        })}`;
        const payload = await fetchJson(url);
        calls += 1;
        const rows = dataGoKrItems(payload);
        for (const row of rows) items.push(normalise(row, { provinceCode, now }));
        if (rows.length < 100) break;
      }
    }
    log(`  TourAPI ${provinceCode} 수집 완료`);
  }

  // 이번 회차에 받은 지역 목록 — 수집기가 이 지역 밖의 이전 수집분을 남기는 데 쓴다.
  const scope = { provinces: rotationFor(now).map(([, code]) => code) };
  return { status: "ok", items, calls, note: `호출 ${calls}회`, scope };
}

/** TourAPI 는 상세조회에서만 주소·개요를 더 준다 — 페이지에서 쓰지 않으므로 목록 필드만 저장한다. */
export const tourApiProvinceNames = provinces.map((p) => p.ko);
