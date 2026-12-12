import snapshot from "@/data/radar/latest.json";

/**
 * 여행 DB 레이더 데이터 접근 계층.
 *
 * `src/data/radar/latest.json` 은 `scripts/radar/collect.mjs` 가 매일 새로 만든다.
 * 화면은 이 파일만 읽으므로, 수집처가 늘어도 페이지 코드는 그대로다.
 */

export type RadarCategory =
  | "festival"
  | "mountain"
  | "temple"
  | "beach"
  | "museum"
  | "attraction"
  | "lake"
  | "waterfall"
  | "park"
  | "camp"
  | "performance";

export type RadarItem = {
  id: string;
  source: "wikidata" | "tourapi" | "gocamping" | "kopis" | string;
  sourceId: string;
  category: RadarCategory;
  name: string;
  nameEn: string;
  province: string;
  lat: number | null;
  lng: number | null;
  elevation: number | null;
  website: string;
  sitelinks: number;
  address?: string;
  tel?: string;
  period?: string;
  venue?: string;
  genre?: string;
  feature?: string;
  sourceUrl: string;
  collectedAt: string;
};

export type RadarSource = {
  id: string;
  name: string;
  operator: string;
  license: string;
  keyed: boolean;
  keyEnv: string | null;
  url: string;
  status: "ok" | "partial" | "key_missing" | "failed" | "skipped";
  items: number;
  note: string;
  calls?: number;
  lastSuccessAt: string | null;
};

export type RadarProvince = { code: string; ko: string; short: string; slug: string; intro: string };

export type RadarSnapshot = {
  schema: number;
  generatedAt: string;
  site: string;
  nextRunHint: string;
  sources: RadarSource[];
  stats: {
    total: number;
    withCoords: number;
    withProvince: number;
    byCategory: Record<string, number>;
    byProvince: Record<string, number>;
    byProvinceCategory: Record<string, number>;
  };
  categories: { code: RadarCategory; ko: string; noun: string }[];
  provinces: RadarProvince[];
  items: RadarItem[];
};

export const radar = snapshot as RadarSnapshot;

export const categories = radar.categories;
export const provinces = radar.provinces;

export const categoryByCode = new Map(categories.map((category) => [category.code, category]));
export const provinceByCode = new Map(provinces.map((province) => [province.code, province]));

const items: RadarItem[] = radar.items;

/** 지역과 좌표가 모두 확인된 항목 — 지역 페이지·지도 링크에 쓴다. */
export const placedItems = items.filter((item) => item.province && item.lat !== null && item.lng !== null);

export function placeableCount(): number {
  return placedItems.length;
}

export const placedIds = new Set(placedItems.map((item) => item.id));

export function itemsOf(provinceCode: string, categoryCode?: RadarCategory): RadarItem[] {
  return placedItems.filter(
    (item) => item.province === provinceCode && (!categoryCode || item.category === categoryCode),
  );
}

export function itemsOfCategory(categoryCode: RadarCategory): RadarItem[] {
  return placedItems.filter((item) => item.category === categoryCode);
}

export function countOf(provinceCode: string, categoryCode: RadarCategory): number {
  return radar.stats.byProvinceCategory[`${provinceCode}|${categoryCode}`] ?? 0;
}

export function categoriesWithData(provinceCode: string): { code: RadarCategory; ko: string; noun: string; count: number }[] {
  // 지역×분류 페이지와 목록은 좌표가 있는 항목으로만 만든다. 좌표가 없는 항목(공연)까지 세면
  // 칩에는 숫자가 뜨는데 들어가면 404 가 되는 빈 페이지가 생긴다.
  return categories
    .map((category) => ({ ...category, count: itemsOf(provinceCode, category.code).length }))
    .filter((category) => category.count > 0);
}

/** 좌표 없이도 보여 줄 수 있는 분류(공연)를 뺀, 테마 페이지가 실제로 열리는 분류. */
export function categoriesWithPlaced(): { code: RadarCategory; ko: string; noun: string; count: number }[] {
  return categories
    .map((category) => ({ ...category, count: itemsOfCategory(category.code).length }))
    .filter((category) => category.count > 0);
}

/**
 * 공연(KOPIS)은 공연장 좌표를 API가 주지 않아 지도·좌표 목록에 넣을 수 없다.
 * 대신 이름·공연장·기간·장르로 보여 주고, 좌표 대신 KOPIS 원문 링크를 단다.
 */
export const performanceItems: RadarItem[] = items
  .filter((item) => item.category === "performance")
  .sort((a, b) => {
    const endA = a.period?.split("~").at(-1)?.trim() ?? "";
    const endB = b.period?.split("~").at(-1)?.trim() ?? "";
    return endA.localeCompare(endB) || a.name.localeCompare(b.name, "ko");
  });

/**
 * 상세 페이지를 여는 항목.
 *
 * 모든 수집 항목에 페이지를 찍어내면 내용이 얇아져 검색 품질에 해가 되고, 빌드도 무거워진다.
 * ① 지역·좌표가 있고 ② 그 분류에서 사람이 찾을 만한 근거(문서 연결·홈페이지)가 있는 항목만,
 * 분류별 상한 안에서 문서가 많은 순서로 연다.
 * 나머지 항목도 지역×분류 목록 표에 이름·높이·좌표와 지도 링크로 모두 실린다(데이터는 버리지 않는다).
 */
const DETAIL_RULE: Record<string, { eligible: (item: RadarItem) => boolean; limit: number }> = {
  mountain: { eligible: (item) => item.sitelinks >= 3, limit: 50 },
  temple: { eligible: (item) => item.sitelinks >= 1 || Boolean(item.website), limit: 35 },
  museum: { eligible: (item) => item.sitelinks >= 1 || Boolean(item.website), limit: 45 },
  beach: { eligible: () => true, limit: 30 },
  attraction: { eligible: () => true, limit: 25 },
  park: { eligible: () => true, limit: 17 },
  lake: { eligible: (item) => item.sitelinks >= 1, limit: 8 },
  waterfall: { eligible: (item) => item.sitelinks >= 1, limit: 6 },
  festival: { eligible: (item) => item.sitelinks >= 1, limit: 4 },
  camp: { eligible: () => true, limit: 120 },
  performance: { eligible: () => false, limit: 0 },
};

function pickDetailItems(): RadarItem[] {
  const picked: RadarItem[] = [];
  for (const [code, rule] of Object.entries(DETAIL_RULE)) {
    const list = placedItems
      .filter((item) => item.category === code && rule.eligible(item))
      .sort((a, b) => b.sitelinks - a.sitelinks || a.name.localeCompare(b.name, "ko"))
      .slice(0, rule.limit);
    picked.push(...list);
  }
  return picked.sort((a, b) => b.sitelinks - a.sitelinks || a.name.localeCompare(b.name, "ko"));
}

export const detailItems = pickDetailItems();

const detailById = new Map(detailItems.map((item) => [item.sourceId.toLowerCase(), item]));

export function spotBySlug(slug: string): RadarItem | undefined {
  return detailById.get(slug.toLowerCase());
}

export function spotPath(item: RadarItem): string {
  return `/ko/spot/${item.sourceId.toLowerCase()}/`;
}

/** 상세 페이지가 실제로 열린 항목만 링크한다(없는 주소로 보내지 않는다). */
export function spotHref(item: RadarItem): string | null {
  return detailById.has(item.sourceId.toLowerCase()) ? spotPath(item) : null;
}

export function distanceMetres(a: RadarItem, b: RadarItem): number {
  if (a.lat === null || a.lng === null || b.lat === null || b.lng === null) return Number.POSITIVE_INFINITY;
  const R = 6_371_000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(h))));
}

/** 기준 항목에서 가까운 순서. 같은 항목은 뺀다. */
export function nearest(
  target: RadarItem,
  pool: RadarItem[] = placedItems,
  { limit = 6, sameCategory = true } = {},
): { item: RadarItem; metres: number }[] {
  return pool
    .filter((item) => item.id !== target.id && (!sameCategory || item.category === target.category))
    .map((item) => ({ item, metres: distanceMetres(target, item) }))
    .filter((entry) => Number.isFinite(entry.metres))
    .sort((a, b) => a.metres - b.metres)
    .slice(0, limit);
}

export function formatDistance(metres: number): string {
  if (!Number.isFinite(metres)) return "";
  if (metres < 1000) return `${metres}m`;
  return `${(metres / 1000).toFixed(metres < 10_000 ? 1 : 0)}km`;
}

export function formatCoord(item: RadarItem): string {
  if (item.lat === null || item.lng === null) return "";
  return `${item.lat.toFixed(4)}, ${item.lng.toFixed(4)}`;
}

/** 지도 링크 — 무료 지도 세 곳(설치·가입 없이 열린다). */
export function mapLinks(item: RadarItem): { label: string; href: string }[] {
  const query = encodeURIComponent(item.name);
  const links = [
    { label: "네이버지도", href: `https://map.naver.com/p/search/${query}` },
    { label: "카카오맵", href: `https://map.kakao.com/?q=${query}` },
  ];
  if (item.lat !== null && item.lng !== null) {
    links.push({ label: "구글지도", href: `https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lng}` });
  } else {
    links.push({ label: "구글지도", href: `https://www.google.com/maps/search/?api=1&query=${query}` });
  }
  return links;
}

/** 분류별 대표 사진(사이트에 이미 있는 CC0 실사만 쓴다). */
export const categoryPhoto: Partial<Record<RadarCategory, string>> = {
  festival: "/blog-images/blog-festival-1.jpg",
  mountain: "/blog-images/blog-camping-4.jpg",
  camp: "/blog-images/blog-camping-2.jpg",
};

/** 항목 정렬 — 사람이 찾는 순서(높은 산·오래된 문서·이름)로 통일한다. */
export function sortItems(list: RadarItem[]): RadarItem[] {
  return [...list].sort((a, b) => {
    if (a.category === "mountain" && b.category === "mountain") {
      return (b.elevation ?? 0) - (a.elevation ?? 0) || a.name.localeCompare(b.name, "ko");
    }
    return b.sitelinks - a.sitelinks || a.name.localeCompare(b.name, "ko");
  });
}

export const generatedDate = radar.generatedAt.slice(0, 10);

export function formatDate(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const kst = new Date(date.getTime() + 9 * 3600_000);
  return `${kst.getUTCFullYear()}년 ${kst.getUTCMonth() + 1}월 ${kst.getUTCDate()}일`;
}

export const sourceStatusLabel: Record<string, string> = {
  ok: "정상 수집",
  partial: "일부 실패",
  key_missing: "인증키 대기",
  failed: "수집 실패",
  skipped: "이번 회차 제외",
};
