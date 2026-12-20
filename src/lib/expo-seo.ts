import type { ExpoGuide } from "@/data/expo-guides";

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

export function expoMetaDescription(guide: ExpoGuide): string {
  return clampDescription(
    `${guide.name} ${guide.dates2027}. ${guide.venueShort} ${guide.hall}. 관람 시간·입장료·교통·주차·주변 정보를 정리한 전시 정보 안내입니다. 방문 전 주최측 공지 확인.`,
    160,
  );
}

export function expoMetaDescriptionEn(guide: ExpoGuide): string {
  return clampDescription(
    `${guide.en.summary} ${guide.startISO} ~ ${guide.endISO}. ${guide.venueEn}, Korea. Exhibition information only.`,
    150,
  );
}
