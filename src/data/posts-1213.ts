import type { Post } from "./posts";

/**
 * 2026-12-13 추가 3편 — 연말 축제 시간대, 겨울 캠핑 철수, 첫날 공항 동선.
 * 금액은 가정 예시로만 쓰고, 요금·일정은 시점에 따라 달라진다는 점을 문장에 밝힌다.
 */
export const posts1213: Post[] = [
  {
    slug: "year-end-festival-timing",
    category: { ko: "축제", en: "Festivals" },
    title: {
      ko: "연말 축제, 사람이 가장 많은 시간은 언제일까요?",
      en: "When is a year-end festival at its busiest?",
    },
    deck: {
      ko: "같은 축제도 시간대에 따라 하루가 완전히 달라집니다. 붐비는 시간을 피하는 세 가지 기준과 이동 동선을 정리했습니다.",
      en: "The same festival can be a different day depending on the hour. Three ways to avoid the crowd, plus a route plan.",
    },
    publishedAt: "2026-12-13",
    minutes: 6,
    images: [
      "/blog-images/blog-festival-1.jpg",
      "/blog-images/blog-festival-2.jpg",
      "/blog-images/blog-festival-3.jpg",
    ],
    sections: [
      {
        heading: "결론부터: 개막 직후와 점심 직후가 가장 붐빕니다",
        paragraphs: [
          "연말 축제는 대개 오후 5시 전후에 조명이 켜지고, 그 시간에 인파가 몰립니다. 개막 첫날과 주말 저녁은 특히 그렇습니다. 반대로 오전 11시 이전과 늦은 밤 9시 이후는 같은 축제라도 훨씬 여유롭습니다.",
          "사람이 많은 시간을 피하는 기준은 세 가지입니다. 조명 점등 시각, 공연 시작 시각, 그리고 대중교통 막차 시간입니다. 이 세 시각만 미리 확인해도 하루 동선이 달라집니다.",
        ],
      },
      {
        heading: "사진을 원한다면 낮, 분위기를 원한다면 밤",
        paragraphs: [
          "낮에는 사람이 적고 사진이 잘 나옵니다. 대신 조명이 켜지기 전이라 축제의 분위기는 덜합니다. 밤에는 분위기가 좋지만, 같은 장소에서 사진을 찍으려면 줄을 서야 합니다.",
          "둘 다 원한다면 오후 4시에 도착해 낮 사진을 먼저 찍고, 점등 직후 한 시간만 머무는 편이 효율적입니다. 점등 직후에는 사람이 가장 많으니, 그 시간을 피해 이동하는 것도 방법입니다.",
        ],
        list: [
          "오전 11시 이전 — 사람 적음, 사진 좋음",
          "오후 4시 — 낮 사진과 점등을 함께",
          "오후 5~7시 — 가장 붐빔, 이동 시간 넉넉히",
          "밤 9시 이후 — 한산, 대신 막차 확인",
        ],
      },
      {
        heading: "이동은 '한 방향'으로만",
        paragraphs: [
          "축제장은 대개 한쪽으로 걸어 들어가고 다른 쪽으로 나오는 구조입니다. 같은 길을 되돌아오면 사람과 정면으로 부딪히고, 시간이 두 배로 걸립니다. 입구와 출구가 다르면 그에 맞춰 동선을 한 방향으로 잡으세요.",
          "주차는 축제장에서 가장 먼 주차장을 고르는 편이 오히려 빠를 때가 있습니다. 가까운 주차장은 진입 대기만 20~30분이 걸리기도 합니다.",
        ],
      },
      {
        heading: "준비물은 세 가지면 충분합니다",
        paragraphs: [
          "연말 축제는 밤 기온이 빠르게 떨어집니다. 핫팩, 얇은 목도리, 보조배터리 세 가지면 대부분 해결됩니다. 음료는 들고 다니기보다 중간에 한 번 앉아서 마시는 편이 체력에 낫습니다.",
          "인파가 많은 행사에서는 가방을 앞으로 메고, 아이와 함께라면 만날 장소를 미리 정해 두세요. 통신이 몰리면 연락이 늦어질 수 있습니다.",
        ],
        list: ["핫팩", "얇은 목도리", "보조배터리", "만날 장소 정해 두기"],
      },
    ],
    relatedCountries: ["jp", "tw", "fr"],
    relatedDeals: ["klook-japan", "booking-stay", "skyscanner-flight"],
  },
  {
    slug: "winter-camping-exit",
    category: { ko: "캠핑", en: "Camping" },
    title: {
      ko: "겨울 캠핑, 장비보다 '철수 시간'이 먼저입니다",
      en: "Winter camping: plan the pack-up before the gear",
    },
    deck: {
      ko: "겨울 캠핑이 힘든 이유는 밤이 아니라 아침입니다. 결로와 철수 시간을 기준으로 하루 일정을 짜는 법을 정리했습니다.",
      en: "The hard part of winter camping is not the night but the morning. Plan the day around condensation and pack-up time.",
    },
    publishedAt: "2026-12-13",
    minutes: 6,
    images: [
      "/blog-images/blog-camping-1.jpg",
      "/blog-images/blog-camping-2.jpg",
      "/blog-images/blog-camping-3.jpg",
    ],
    sections: [
      {
        heading: "결론부터: 해가 뜨기 전에 철수를 시작합니다",
        paragraphs: [
          "겨울 캠핑에서 가장 힘든 순간은 새벽이 아니라 아침 7~9시입니다. 텐트 안에 결로가 가득 차 있고, 손이 얼어서 정리가 안 됩니다. 그래서 철수는 해가 뜨기 전에 시작하는 편이 낫습니다. 기온이 가장 낮을 때 짐을 싸면 젖은 장비가 얼어붙지 않습니다.",
          "일정은 '몇 시에 도착'이 아니라 '몇 시에 철수 완료'로 잡으세요. 철수에 걸리는 시간은 여름의 두 배로 보는 것이 안전합니다.",
        ],
      },
      {
        heading: "결로는 환기로 줄입니다",
        paragraphs: [
          "텐트 안 결로는 숨과 요리에서 나오는 수증기가 차가운 천에 닿아 생깁니다. 밤새 환기를 조금이라도 열어 두면 결로가 크게 줄어듭니다. 다만 너무 열면 체온을 잃으니, 상단 환기구만 살짝 여는 정도가 적당합니다.",
          "요리는 텐트 밖에서 하고, 젖은 옷은 텐트 안에 들이지 마세요. 이 두 가지만 지켜도 아침 정리가 절반으로 줄어듭니다.",
        ],
        list: [
          "상단 환기구 살짝 열기",
          "요리는 텐트 밖에서",
          "젖은 옷은 텐트 안에 두지 않기",
          "침낭은 아침에 바로 말리기",
        ],
      },
      {
        heading: "장비는 '손이 닿는 곳'에",
        paragraphs: [
          "겨울에는 장갑을 벗고 오래 작업할 수 없습니다. 철수에 필요한 것 — 팩, 끈, 쓰레기봉투 — 을 한 바구니에 모아 두세요. 장비를 찾는 시간이 체감 온도를 가장 크게 떨어뜨립니다.",
          "전기·난방 장비를 쓰는 사이트라면 연장선과 용량을 미리 확인하세요. 같은 사이트라도 계절에 따라 사용 가능한 장비가 다를 수 있습니다.",
        ],
      },
      {
        heading: "안전은 '되돌아올 수 있는 계획'으로",
        paragraphs: [
          "겨울 산행과 캠핑은 날씨가 빠르게 바뀝니다. 출발 전에 기상 특보를 확인하고, 같은 일정이라도 중간에 철수할 수 있는 지점을 정해 두세요. 무리해서 일정을 채우는 것보다, 다음에 다시 오는 편이 낫습니다.",
          "혼자 가지 않는다면 귀가 시간을 가족에게 알려 두세요. 통신이 약한 지역이라면 예상 귀가 시간을 미리 말해 두는 것만으로도 안심이 됩니다.",
        ],
      },
    ],
    relatedCountries: ["jp", "au", "us"],
    relatedDeals: ["yanolja-domestic", "goodchoice-domestic", "hertz-car"],
  },
  {
    slug: "arrival-first-90-minutes",
    category: { ko: "여행 팁", en: "Travel tips" },
    title: {
      ko: "공항 도착 후 90분, 어디서 시간을 잃을까요?",
      en: "The first ninety minutes after landing: where the time goes",
    },
    deck: {
      ko: "입국 후 첫 90분은 대개 세 곳에서 막힙니다. 순서를 미리 정하면 첫날 오후를 여행에 쓸 수 있습니다.",
      en: "Most first-day delays happen in three places. Decide the order in advance and the afternoon is yours.",
    },
    publishedAt: "2026-12-13",
    minutes: 5,
    images: [
      "/blog-images/blog-codes-2.jpg",
      "/blog-images/blog-codes-3.jpg",
      "/blog-images/blog-prep-2.jpg",
    ],
    sections: [
      {
        heading: "결론부터: 통신 → 환전 → 이동 순서로 정리합니다",
        paragraphs: [
          "공항에 도착하면 입국심사, 수하물, 통신, 환전, 이동수단 다섯 가지를 거칩니다. 이 중 시간이 가장 많이 걸리는 것은 대개 통신과 이동입니다. 순서를 정해 두면 30~40분을 아낄 수 있습니다.",
          "가장 효율적인 순서는 통신(유심·eSIM 활성화) → 현금 인출 → 이동수단 탑승입니다. 유심을 사는 곳과 ATM은 대개 같은 층에 있고, 이동수단은 마지막에 정하면 됩니다.",
        ],
      },
      {
        heading: "통신은 비행기 안에서 준비합니다",
        paragraphs: [
          "eSIM은 출발 전에 설치하고, 도착 후 데이터를 켜는 방식이 가장 빠릅니다. 공항에서 유심을 사는 경우에는 여권이 필요하고, 줄이 길면 20분 이상 걸립니다.",
          "로밍을 쓰더라도 도착 직후 데이터 로밍을 켜고, 지도 앱을 미리 다운로드해 두세요. 공항 와이파이는 연결이 불안정한 경우가 많습니다.",
        ],
        list: [
          "eSIM은 출발 전 설치",
          "지도·번역 앱 오프라인 저장",
          "로밍은 도착 후 데이터 켜기",
          "유심 구매 시 여권 준비",
        ],
      },
      {
        heading: "환전은 공항에서 전부 하지 않습니다",
        paragraphs: [
          "공항 환전소는 수수료가 높은 편입니다. 도착일 하루치 교통비와 식비 정도만 바꾸고, 나머지는 시내 ATM이나 환전소를 이용하세요. 카드 결제가 되는 곳이 많으니 현금을 많이 들고 다닐 필요도 없습니다.",
          "ATM을 쓸 때는 '현지 통화로 결제'를 선택하세요. 원화로 결제하면 환전 수수료가 한 번 더 붙는 경우가 있습니다.",
        ],
      },
      {
        heading: "이동수단은 두 가지를 비교해 둡니다",
        paragraphs: [
          "공항 철도와 택시, 또는 공항버스와 택시를 미리 비교해 두세요. 도착 시간대에 따라 막히는 구간이 다릅니다. 심야 도착이라면 운행 시간이 끊긴 노선이 있으니, 마지막 운행 시간을 확인해야 합니다.",
          "숙소 체크인 시간보다 일찍 도착한다면 짐 보관 가능 여부를 미리 확인하세요. 이 한 가지 확인이 첫날 2시간을 만들어 줍니다.",
        ],
      },
    ],
    relatedCountries: ["jp", "sg", "th"],
    relatedDeals: ["airalo-esim", "skyscanner-flight", "booking-stay"],
  },
];
