import linkStore from "@/data/affiliate-links.json";

/**
 * 제휴 링크 계층.
 *
 * `src/data/affiliate-links.json` 은 `npm run affiliate:links`(Travelpayouts 링크 API)나
 * `npm run affiliate:set -- <dealId> <url>`(직접 제휴처에서 받은 링크)로만 채운다.
 * 파일이 비어 있으면 모든 링크는 지금처럼 제휴처 공식 주소 그대로 나간다.
 * 승인 전에 추적 파라미터를 지어내지 않는다.
 */
type LinkStore = {
  schema: number;
  generatedAt: string | null;
  source: string | null;
  links: Record<string, string>;
};

type DealLike = { id: string; url: string };

const store = linkStore as LinkStore;

/**
 * Travelpayouts 파트너 ID(marker). 2026-12-12 API 로 확정.
 * 계정 화면의 `ID 820906` 이 marker 이고, 프로젝트 `Travel` 의 615785 는 trs(프로젝트 ID)다.
 * 링크 API 는 marker=615785 를 "invalid marker" 로 거절하고 820906 을 받는다.
 */
export const TRAVELPAYOUTS_MARKER = "820906";

/**
 * Travelpayouts 자체 상품은 링크 API 없이 `?marker=` 만 붙이면 추적된다.
 * (아비아세일즈 항공 검색 · 호텔룩 숙소 검색 — `https://www.aviasales.com/?marker=ID`)
 * 아비아세일즈는 링크 API 로도 발급되므로 build-links 가 만든 tp.media 링크가 있으면 그것을 먼저 쓴다.
 * 부킹·아고다·클룩·겟유어가이드·eSIM 은 링크 API 로 발급한 링크가 필요하므로 여기에 넣지 않는다.
 */
const MARKER_HOSTS = new Set([
  "aviasales.com",
  "www.aviasales.com",
  "hotellook.com",
  "www.hotellook.com",
  "search.hotellook.com",
]);

/** 마커를 붙일 수 있는 주소면 마커를 붙여 돌려준다. 아니면 원래 주소 그대로. */
export function withMarker(url: string, marker: string = TRAVELPAYOUTS_MARKER): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return url;
    if (!MARKER_HOSTS.has(parsed.hostname)) return url;
    parsed.searchParams.set("marker", marker);
    return parsed.toString();
  } catch {
    return url;
  }
}

/** 저장된 추적 링크. https 가 아니면 없는 것으로 본다. */
export function trackedUrl(id: string): string | null {
  const url = store.links?.[id];
  if (typeof url !== "string" || !url.startsWith("https://")) return null;
  return url;
}

/** 제휴 링크가 있으면 그것을, 없으면 원래 공식 주소를 쓴다. */
export function pickUrl(deal: DealLike, links: Record<string, string>): string {
  const url = links[deal.id];
  if (typeof url === "string" && url.startsWith("https://")) return url;
  return deal.url;
}

/** 화면이 쓰는 최종 링크. 발급 링크가 없어도 마커가 붙는 곳은 마커를 붙인다. */
export function dealUrl(deal: DealLike): string {
  return withMarker(pickUrl(deal, store.links ?? {}));
}

/** 복사 버튼이 클립보드에 넣을 링크(화면 링크와 같아야 한다). */
export function dealLink(deal: DealLike): string {
  return dealUrl(deal);
}

/** 제휴 링크가 실제로 켜져 있는지(관리·문서 확인용). */
export function affiliateStatus(): { live: boolean; count: number; generatedAt: string | null } {
  const count = Object.keys(store.links ?? {}).length;
  return { live: count > 0, count, generatedAt: store.generatedAt };
}
