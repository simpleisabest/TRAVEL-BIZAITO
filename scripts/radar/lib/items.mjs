/**
 * 수집 항목 정규화 유틸.
 *
 * - 같은 곳을 여러 출처가 잡을 때(예: TourAPI 축제 + 위키데이터 축제) 이름·좌표가 가까우면 한 건으로 합친다.
 * - 사이트 URL 은 `{분류}/{출처ID}` 로 고정한다(이름이 바뀌어도 주소가 깨지지 않게).
 */

/** 두 좌표 사이 거리(m). 하버사인. */
export function distanceMetres(a, b) {
  if (!a || !b || a.lat == null || b.lat == null) return Number.POSITIVE_INFINITY;
  const R = 6_371_000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(h))));
}

/** 이름 비교용 키: 공백·가운뎃점·괄호 설명 제거. */
export function nameKey(name) {
  return String(name ?? "")
    .replace(/\([^)]*\)/g, "")
    .replace(/[\s·・.,'"`-]/g, "")
    .toLowerCase();
}

export function spotPath(item) {
  return `/ko/spot/${item.sourceId.toLowerCase()}/`;
}

/**
 * 같은 항목 중복 제거.
 * 1) 출처 안에서 id 가 같으면 하나.
 * 2) 출처가 달라도 분류가 같고 이름 키가 같으며 2km 안이면 TourAPI/KOPIS 같은 1차 출처를 남긴다.
 */
export function dedupeItems(items) {
  const priority = { tourapi: 0, kopis: 0, gocamping: 0, wikidata: 1 };
  const sorted = [...items].sort((a, b) => (priority[a.source] ?? 9) - (priority[b.source] ?? 9));
  const kept = [];
  const byId = new Set();
  const buckets = new Map();

  for (const item of sorted) {
    if (byId.has(item.id)) continue;
    const key = `${item.category}|${nameKey(item.name)}`;
    const bucket = buckets.get(key) ?? [];
    // 같은 출처 안에서는 id 가 다르면 다른 곳이다(동명이지·동명 산이 실제로 많다).
    // 서로 다른 출처가 같은 이름·같은 자리를 잡았을 때만 합친다.
    const duplicate = bucket.find(
      (other) =>
        other.source !== item.source &&
        (distanceMetres(item, other) < 2000 || (!item.lat && !other.lat)),
    );
    if (duplicate) continue;
    byId.add(item.id);
    bucket.push(item);
    buckets.set(key, bucket);
    kept.push(item);
  }
  return kept;
}

/** 분류·지역별 집계. */
export function buildStats(items) {
  const byCategory = {};
  const byProvince = {};
  const byProvinceCategory = {};
  let withCoords = 0;
  let withProvince = 0;

  for (const item of items) {
    byCategory[item.category] = (byCategory[item.category] ?? 0) + 1;
    if (item.lat != null) withCoords += 1;
    if (item.province) {
      withProvince += 1;
      byProvince[item.province] = (byProvince[item.province] ?? 0) + 1;
      const key = `${item.province}|${item.category}`;
      byProvinceCategory[key] = (byProvinceCategory[key] ?? 0) + 1;
    }
  }

  return { total: items.length, withCoords, withProvince, byCategory, byProvince, byProvinceCategory };
}

/** 이전 스냅샷과 새 수집분 병합. 실패한 출처는 이전 데이터를 그대로 남긴다(빈 화면 방지). */
export function mergeWithPrevious(previousItems, freshItems, activeSources) {
  const kept = previousItems.filter((item) => !activeSources.has(item.source));
  return dedupeItems([...kept, ...freshItems]);
}
