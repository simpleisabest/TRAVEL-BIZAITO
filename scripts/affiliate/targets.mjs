/**
 * 제휴 링크 생성 대상 목록.
 *
 * - `travelpayouts`: Travelpayouts 파트너 링크 API 로 자동 변환한다(`npm run affiliate:links`).
 * - `marker`: Travelpayouts 자체 상품이라 링크 API 없이 `?marker=820906` 만 붙이면 추적된다
 *   (src/lib/affiliate.ts 의 withMarker 가 화면 링크에 붙인다). build-links 는 건너뛴다.
 * - `manual`: Travelpayouts 에 없는 곳(국내 OTA·철도·스카이스캐너 등)이라 직접 승인받은
 *   추적 링크를 `npm run affiliate:set -- <id> <url>` 로 넣는다.
 *
 * URL 은 deals.ts 의 `url` 과 같아야 한다(tests/affiliate.test.ts 가 검사).
 */
export const targets = [
  { id: "booking-stay", url: "https://www.booking.com/", network: "travelpayouts" },
  { id: "agoda-stay", url: "https://www.agoda.com/", network: "travelpayouts" },
  { id: "aviasales-flight", url: "https://www.aviasales.com/", network: "travelpayouts" },
  { id: "hotellook-stay", url: "https://search.hotellook.com/", network: "marker" },
  { id: "skyscanner-flight", url: "https://www.skyscanner.co.kr/", network: "manual" },
  { id: "myrealtrip-flight", url: "https://www.myrealtrip.com/", network: "manual" },
  { id: "myrealtrip-stay", url: "https://www.myrealtrip.com/", network: "manual" },
  { id: "myrealtrip-activity", url: "https://www.myrealtrip.com/", network: "manual" },
  { id: "yanolja-domestic", url: "https://www.yanolja.com/", network: "manual" },
  { id: "goodchoice-domestic", url: "https://www.goodchoice.kr/", network: "manual" },
  { id: "klook-japan", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-vietnam", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-thailand", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-taiwan", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-singapore", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-usa", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-australia", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "klook-europe", url: "https://www.klook.com/ko/", network: "travelpayouts" },
  { id: "airalo-esim", url: "https://www.airalo.com/", network: "travelpayouts" },
  { id: "hertz-car", url: "https://www.hertz.com/", network: "manual" },
  { id: "rail-europe", url: "https://www.raileurope.com/", network: "manual" },
  { id: "rail-korail", url: "https://www.letskorail.com/", network: "manual" },
  { id: "tripcom-stay", url: "https://kr.trip.com/", network: "travelpayouts" },
  { id: "getyourguide-activity", url: "https://www.getyourguide.com/ko-kr/", network: "travelpayouts" },
  { id: "yesim-esim", url: "https://yesim.app/", network: "travelpayouts" },
  { id: "saily-esim", url: "https://saily.com/", network: "travelpayouts" },
];

export const targetById = new Map(targets.map((target) => [target.id, target]));
