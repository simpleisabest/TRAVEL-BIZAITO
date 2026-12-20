import type { PlaceGuide } from "@/data/place-guide";

/**
 * 검색 결과 소개 문장(meta description)은 50~170자 안에 들어가야 seo100point.com 100점 기준을 만족한다.
 * 넘치면 단어 경계에서 자르고 말줄임표를 붙인다.
 */
export function clampDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const atSpace = cut.lastIndexOf(" ");
  return `${(atSpace > max * 0.6 ? cut.slice(0, atSpace) : cut).trim()}…`;
}

export function placeMetaDescription(guide: PlaceGuide): string {
  const raw = `${guide.name} 방문 안내. ${guide.address}. ${guide.transit} ${guide.hours}. 주차·주변 정보를 정리한 방문 정보 안내입니다. 방문 전 공식 안내 확인.`
    // HTML 메타 태그에서 따옴표가 &#x27; 등으로 치환돼 글자 수가 늘지 않도록 굽은 따옴표로 바꾼다.
    .replace(/'/g, "’")
    .replace(/"/g, "”");
  return clampDescription(raw, 160);
}

export function placeMetaDescriptionEn(guide: PlaceGuide): string {
  const raw = `${guide.en.summary} ${guide.address}, Korea. Visitor information only.`
    .replace(/'/g, "’")
    .replace(/"/g, "”");
  return clampDescription(raw, 155);
}
