import type { FestivalGuide } from "@/data/festival-guides";

/**
 * 검색 결과 소개 문장(meta description)은 50~160자 안에 들어가야 seo100point.com 100점 기준을 만족한다.
 * 넘치면 단어 경계에서 자르고 말줄임표를 붙인다.
 */
export function clampDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const atSpace = cut.lastIndexOf(" ");
  return `${(atSpace > max * 0.6 ? cut.slice(0, atSpace) : cut).trim()}…`;
}

export function festivalMetaDescription(guide: FestivalGuide): string {
  const schedule = guide.datesConfirmed
    ? guide.dates2027
    : `2027년 일정 미발표(${guide.lastKnownDates.replace(/\s*개최$/, "")})`;
  return clampDescription(
    `${guide.name} ${guide.tagline}. ${guide.region} · ${schedule}. 교통·주차·입장료·주변 정보를 정리한 여행 정보 안내입니다. 방문 전 주최측 공지 확인.`,
  );
}

export function festivalMetaDescriptionEn(guide: FestivalGuide): string {
  const schedule = guide.datesConfirmed ? `${guide.startISO} ~ ${guide.endISO}` : "2027 dates not announced yet";
  // 영문 아포스트로피(&#x27;)가 HTML 에서 늘어나므로 140자에서 자른다.
  return clampDescription(`${guide.en.summary} ${schedule}. Travel information only.`, 140);
}
