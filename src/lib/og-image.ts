/**
 * 비자이토 트립 대표 공유 이미지(1200×630).
 * 레이더 허브·시도·장소(spot)처럼 장소 실사 사진이 없는 페이지의 og:image 폴백.
 * 이미지 생성: scripts/make-og-wide.py
 */
export const siteOgImage = {
  url: "/logo/trip-og-1200x630.png",
  width: 1200,
  height: 630,
  alt: "비자이토 트립 — 어디로 갈지부터, 얼마 쓸지까지 한 화면에서.",
} as const;
