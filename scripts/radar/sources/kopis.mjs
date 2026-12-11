/**
 * KOPIS 공연예술통합전산망 수집기.
 *
 * `http://www.kopis.or.kr/openApi/restful/pblprfr?service={키}&stdate=YYYYMMDD&eddate=YYYYMMDD&cpage=&rows=`
 * 응답은 XML(하루 최대 100건 × 여러 쪽). 조회 기간은 한 번에 최대 31일이라
 * "오늘부터 30일 뒤까지"를 매일 다시 받아 기간이 지난 공연은 자연히 빠진다.
 * 인증키(`KOPIS_SERVICE_KEY`)가 없으면 요청하지 않고 `key_missing` 으로 끝낸다.
 */
import { fetchText, kopisRecords } from "../lib/http.mjs";
import { provinces } from "../lib/provinces.mjs";

const BASE = "https://www.kopis.or.kr/openApi/restful/pblprfr";

const provinceByAreaName = new Map(
  provinces.flatMap((p) => [
    [p.ko, p.code],
    [p.short, p.code],
    [p.ko.replace(/특별자치도|특별자치시|특별시|광역시|도$/, ""), p.code],
  ]),
);

function provinceCodeOf(area) {
  const name = String(area ?? "").trim();
  if (!name) return "";
  if (provinceByAreaName.has(name)) return provinceByAreaName.get(name);
  for (const [key, code] of provinceByAreaName) {
    if (key && name.startsWith(key)) return code;
  }
  return "";
}

const ymd = (date) =>
  `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;

export async function collectKopis({ key, now = new Date(), log = () => {}, maxPages = 6 }) {
  if (!key) {
    return { status: "key_missing", items: [], note: "KOPIS_SERVICE_KEY 없음 — 인증키를 넣으면 매일 자동 수집", calls: 0 };
  }
  const kst = new Date(now.getTime() + 9 * 3600_000);
  const from = ymd(kst);
  const to = ymd(new Date(kst.getTime() + 30 * 86_400_000));
  const items = [];
  let calls = 0;

  for (let page = 1; page <= maxPages; page += 1) {
    const url = `${BASE}?${new URLSearchParams({
      service: key,
      stdate: from,
      eddate: to,
      cpage: String(page),
      rows: "100",
    })}`;
    const xml = await fetchText(url, { accept: "application/xml" });
    calls += 1;
    const records = kopisRecords(xml);
    if (records.length === 0) break;
    for (const record of records) {
      if (!record.mt20id || !record.prfnm) continue;
      items.push({
        id: `kopis:${record.mt20id}`,
        source: "kopis",
        sourceId: record.mt20id,
        category: "performance",
        name: record.prfnm,
        nameEn: "",
        province: provinceCodeOf(record.area),
        lat: null,
        lng: null,
        elevation: null,
        website: "",
        sitelinks: 0,
        venue: record.fcltynm ?? "",
        genre: record.genrenm ?? "",
        period: [record.prfpdfrom, record.prfpdto].filter(Boolean).join(" ~ "),
        state: record.prfstate ?? "",
        sourceUrl: `https://www.kopis.or.kr/por/db/pblprfr/pblprfrView.do?mt20id=${record.mt20id}`,
        collectedAt: now.toISOString(),
      });
    }
    if (records.length < 100) break;
  }
  log(`  KOPIS 공연 ${items.length}건 (호출 ${calls}회)`);
  return { status: "ok", items, calls, note: `호출 ${calls}회 · ${from}~${to}` };
}
