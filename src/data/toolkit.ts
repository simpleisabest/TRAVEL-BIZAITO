/**
 * 트래블 툴킷 — 여행 준비 항목별 제휴 묶음.
 *
 * 홈의 "여행 준비물" 섹션이 이 순서대로 그룹을 그린다. 항목은 실제로 추적 링크가
 * 발급된(deals.ts 에 존재하는) 제휴 id 만 넣는다. 링크가 없으면 카드도 없다.
 * 그룹 이름·설명은 사전(`dict.toolkit`)이 갖고, 여기에는 id 만 둔다.
 */
export type ToolkitGroupKey =
  | "flight"
  | "esim"
  | "transfer"
  | "car"
  | "activity"
  | "luggage"
  | "compensation";

export type ToolkitGroup = { key: ToolkitGroupKey; dealIds: readonly string[] };

/** 여행 순서대로: 항공권 → eSIM → 공항 픽업 → 렌터카 → 액티비티 → 짐 보관 → 보상 */
export const toolkitGroups: readonly ToolkitGroup[] = [
  { key: "flight", dealIds: ["aviasales-flight", "kiwi-flight"] },
  { key: "esim", dealIds: ["airalo-esim", "saily-esim", "yesim-esim", "drimsim-esim", "gigsky-esim"] },
  { key: "transfer", dealIds: ["welcomepickups-transfer", "kiwitaxi-transfer", "gettransfer-car", "intuitravel-activities"] },
  { key: "car", dealIds: ["localrent-car", "qeeq-car", "economybookings-car"] },
  { key: "activity", dealIds: ["kkday-activities", "tiqets-activities", "gocity-passes", "wegotrip-tours", "bikesbooking-bike"] },
  { key: "luggage", dealIds: ["radicalstorage-luggage"] },
  { key: "compensation", dealIds: ["airhelp-compensation", "compensair-compensation"] },
] as const;
