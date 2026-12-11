import type { Post } from "./posts";

/**
 * 2026-12-12 추가 3편 — 12월 해외여행 준비.
 * 금액은 '가정 예시'로만 쓰고, 항공·숙소 요금은 시점에 따라 달라진다는 점을 문장에 밝힌다.
 * 제휴 링크는 deals.ts의 id만 참조한다.
 */
export const posts1212: Post[] = [
  {
    slug: "december-trip-three-decisions",
    category: { ko: "여행 준비", en: "Trip prep" },
    title: {
      ko: "12월 해외여행, 환전보다 먼저 정할 세 가지",
      en: "Three decisions before you change any money for a December trip",
    },
    deck: {
      ko: "환전은 마지막 단계입니다. 결제 수단, 통신, 보험 세 가지를 먼저 정하면 첫날 헤매는 시간이 사라집니다.",
      en: "Currency exchange is the last step. Decide payment, connectivity and insurance first and the first day stops being a scramble.",
    },
    publishedAt: "2026-12-12",
    minutes: 6,
    images: [
      "/blog-images/blog-codes-1.jpg",
      "/blog-images/blog-codes-2.jpg",
      "/blog-images/blog-codes-3.jpg",
    ],
    sections: [
      {
        heading: "먼저 정할 것: 돈, 연결, 보험",
        paragraphs: [
          "여행 준비 목록은 길지만, 실제로 첫날 문제가 되는 것은 세 가지입니다. 결제가 안 되는 것, 인터넷이 안 되는 것, 아팠을 때 어디로 가야 할지 모르는 것입니다. 환전은 이 세 가지가 정해진 뒤에 계산해도 늦지 않습니다.",
          "12월은 특히 결제 실패가 늘어나는 시기입니다. 연말에는 카드사 해외 이용 점검 공지가 늘고, 현지 가게 중에는 카드 단말이 오래된 곳도 많습니다. 카드 한 장에만 의존하지 않는 것이 안전합니다.",
        ],
      },
      {
        heading: "① 결제 — 카드 두 장, 현금은 하루치만",
        paragraphs: [
          "카드는 국제 결제가 되는 것 두 장을 서로 다른 브랜드로 챙기세요. 한 장이 막혀도 다른 한 장으로 넘어갈 수 있습니다. 현금은 도착일 하루치 정도만 미리 준비하고, 나머지는 현지 ATM이나 환전소를 이용하는 편이 안전합니다.",
          "ATM을 쓸 때는 수수료 안내 화면에서 '현지 통화로 결제'를 선택하세요. 원화로 결제하면 환전 수수료가 한 번 더 붙는 경우가 있습니다.",
        ],
        list: [
          "국제 결제 카드 2장(서로 다른 브랜드)",
          "카드사 해외 이용 정지 해제 여부 확인",
          "현금은 도착일 하루치만",
          "ATM 이용 시 현지 통화 결제 선택",
        ],
      },
      {
        heading: "② 연결 — 로밍인지 유심·eSIM인지",
        paragraphs: [
          "통신은 세 가지 중 하나를 고르면 됩니다. 통신사 로밍, 현지 유심, eSIM입니다. 로밍은 개통이 간단하지만 요금이 높은 편이고, 유심은 저렴하지만 공항에서 줄을 서야 할 수 있습니다. eSIM은 미리 설치해 두고 도착하면 켜면 됩니다.",
          "중요한 것은 요금이 아니라 '도착 직후 지도와 메신저가 되는가'입니다. 공항에서 와이파이를 찾아 헤매는 시간이 여행 첫 시간을 가장 많이 잡아먹습니다.",
        ],
      },
      {
        heading: "③ 보험 — 가입보다 확인이 먼저",
        paragraphs: [
          "여행자 보험은 가입 자체보다 보장 범위 확인이 중요합니다. 기존 카드나 보험에 해외 의료 보장이 붙어 있는 경우도 있어, 중복으로 들 필요가 없습니다.",
          "확인할 항목은 세 가지입니다. 해외 의료비 한도, 휴대폰 분실 보장 여부, 항공 지연 보장 여부입니다. 겨울 유럽·북미는 지연이 잦으므로 지연 보장이 있는지 보세요.",
        ],
        list: [
          "해외 의료비 보장 한도와 자기부담금",
          "휴대폰·노트북 분실·파손 보장",
          "항공 지연·결항 보장",
          "기존 카드·보험과 중복 여부",
        ],
      },
    ],
    relatedCountries: ["jp", "vn", "th"],
    relatedDeals: ["airalo-esim", "skyscanner-flight", "booking-stay"],
  },
  {
    slug: "winter-4day-budget-split",
    category: { ko: "예산", en: "Budget" },
    title: {
      ko: "3박4일 예산, 항공·숙소·식비로 나눠 잡는 순서",
      en: "Splitting a 4-day budget into flights, beds and meals",
    },
    deck: {
      ko: "총예산을 먼저 정하면 어디서 줄여야 할지 보이지 않습니다. 네 칸으로 나눠 잡고, 마지막에 여유분을 붙이는 순서를 정리했습니다.",
      en: "A total budget hides where the money goes. Split it into four lines, then add a buffer last — in that order.",
    },
    publishedAt: "2026-12-12",
    minutes: 6,
    images: [
      "/blog-images/blog-codes-2.jpg",
      "/blog-images/blog-codes-4.jpg",
      "/blog-images/blog-winter-2.jpg",
    ],
    sections: [
      {
        heading: "왜 총액부터 정하면 실패하나",
        paragraphs: [
          "총예산 100만 원을 정하면, 항공에 얼마를 써야 하는지 판단할 기준이 없습니다. 그래서 항공을 먼저 결제하고 남은 돈으로 숙소를 잡다가, 마지막에 식비가 부족해집니다.",
          "순서를 바꾸면 쉽습니다. 항공과 숙소는 고정비, 식비와 교통·입장료는 변동비로 나눕니다. 고정비를 먼저 확정하고, 변동비는 하루 단위로 나눠 봅니다.",
        ],
      },
      {
        heading: "네 칸으로 나누기",
        paragraphs: [
          "아래 비율은 정답이 아니라 시작점입니다. 예를 들어 3박4일 1인 총예산이 100만 원이라면, 항공 40만·숙소 25만·식비 20만·교통·입장료 15만처럼 나눠 볼 수 있습니다. 이 숫자는 가정 예시이고, 실제 요금은 시기와 도시에 따라 크게 달라집니다.",
        ],
        list: [
          "항공 — 총예산의 35~45%. 날짜를 하루 옮기면 크게 달라집니다.",
          "숙소 — 20~30%. 역에서 먼 곳은 교통비로 돌아옵니다.",
          "식비 — 15~25%. 하루 두 끼는 정하고 한 끼는 현장에서 정합니다.",
          "교통·입장료 — 10~20%. 도시 패스가 항상 이득은 아닙니다.",
        ],
      },
      {
        heading: "여유분은 마지막에 10%",
        paragraphs: [
          "네 칸을 다 채우고 남은 돈이 없으면, 예상하지 못한 지출에서 무너집니다. 공항 교통, 짐 보관, 갑작스러운 택시처럼 계획에 없던 돈은 반드시 나옵니다.",
          "그래서 총예산의 10%는 '쓰지 않는 돈'으로 따로 두세요. 돌아와서 남으면 그게 절약이고, 쓰면 그게 여행의 여유입니다.",
        ],
      },
    ],
    relatedCountries: ["jp", "tw", "th"],
    relatedDeals: ["skyscanner-flight", "agoda-stay", "klook-japan"],
  },
  {
    slug: "first-solo-trip-first-day",
    category: { ko: "여행 팁", en: "Travel tips" },
    title: {
      ko: "혼자 떠나는 첫 해외여행, 첫날 실패를 막는 동선",
      en: "Your first solo trip: a first day designed not to go wrong",
    },
    deck: {
      ko: "첫날은 관광보다 '도착해서 숙소까지'가 목표입니다. 공항에서 숙소까지의 동선과 첫날 저녁 계획을 미리 정해 두면 여행 전체가 편해집니다.",
      en: "Day one is not for sightseeing. It is for getting from the airport to the bed. Plan that route, and one easy evening, before you fly.",
    },
    publishedAt: "2026-12-12",
    minutes: 5,
    images: [
      "/blog-images/blog-codes-3.jpg",
      "/blog-images/blog-festival-1.jpg",
      "/blog-images/blog-codes-1.jpg",
    ],
    sections: [
      {
        heading: "첫날의 목표는 이동입니다",
        paragraphs: [
          "혼자 떠나는 첫 여행에서 무너지는 지점은 대개 첫날 저녁입니다. 숙소를 못 찾거나, 체크인 시간을 놓치거나, 배가 고픈데 어디를 가야 할지 모르는 상황입니다. 이 세 가지는 미리 정해 두면 대부분 사라집니다.",
          "그래서 첫날 일정에는 관광지를 넣지 않는 편이 낫습니다. 도착 시간에서 숙소까지 90분, 체크인, 저녁 한 끼. 이 세 가지가 그날의 목표입니다.",
        ],
      },
      {
        heading: "공항에서 숙소까지, 세 가지를 미리",
        paragraphs: [
          "공항에서 숙소로 가는 방법은 세 가지 중 하나를 미리 정하세요. 공항철도·버스, 택시, 픽업입니다. 야간 도착이라면 택시나 픽업을 권합니다. 요금은 조금 더 들지만, 첫날의 불확실성을 없애는 값이라고 생각하면 됩니다.",
        ],
        list: [
          "숙소 주소를 현지 언어로 캡처해 두기 (택시 기사에게 보여 줄 용도)",
          "공항에서 숙소까지 예상 시간과 마지막 차 시간",
          "체크인이 늦은 도착을 받아 주는지 미리 확인",
        ],
      },
      {
        heading: "첫날 저녁은 '가까운 곳'으로",
        paragraphs: [
          "첫날 저녁은 숙소에서 걸어갈 수 있는 곳으로 정하세요. 유명한 식당을 찾아 이동하면 피곤과 실망이 겹칩니다. 숙소 근처 편의점이나 작은 식당에서 한 끼를 먹고, 다음 날 동선을 확인하는 것으로 첫날은 충분합니다.",
          "그리고 첫날 밤에 할 일이 하나 있습니다. 다음 날 아침에 갈 곳의 위치와 여는 시간을 확인해 두는 것입니다. 이 5분이 둘째 날의 아침을 결정합니다.",
        ],
      },
    ],
    relatedCountries: ["jp", "vn", "tw"],
    relatedDeals: ["airalo-esim", "booking-stay", "myrealtrip-activity"],
  },
];
