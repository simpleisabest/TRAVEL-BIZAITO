import type { Post } from "./posts";

/**
 * 2026-12-14 추가 3편 — 1월 초 출발(연휴 뒤 가격), 겨울 캐리어 무게, 해외에서 아플 때.
 * 금액은 가정 예시로만 쓰고, 요금·일정은 시점에 따라 달라진다는 점을 문장에 밝힌다.
 */
export const posts1214: Post[] = [
  {
    slug: "january-second-week-trip",
    category: { ko: "여행 팁", en: "Travel tips" },
    title: {
      ko: "1월 2일에 떠나면 왜 더 싸질까요?",
      en: "Why leaving on 2 January is often cheaper than leaving on 1 January",
    },
    deck: {
      ko: "연휴 첫날과 마지막 날은 가장 비쌉니다. 하루만 옮겨도 가격이 달라지는 이유와, 1월 초에 떠날 때 확인할 세 가지를 정리했습니다.",
      en: "The first and last days of a holiday are the most expensive. One day of flexibility changes the price — here is what to check in early January.",
    },
    publishedAt: "2026-12-14",
    minutes: 6,
    images: [
      "/blog-images/blog-winter-1.jpg",
      "/blog-images/blog-winter-2.jpg",
      "/blog-images/blog-winter-3.jpg",
    ],
    sections: [
      {
        heading: "결론부터: 연휴 첫날과 마지막 날을 피하면 됩니다",
        paragraphs: [
          "1월 1일 출발과 1월 2일 출발은 같은 주말처럼 보이지만 수요가 다릅니다. 연휴 첫날은 모두가 같은 시간에 떠나고, 마지막 날은 모두가 같은 시간에 돌아옵니다. 항공권과 숙소 가격은 그 두 날에 몰립니다.",
          "하루만 옮겨도 좌석 선택의 폭이 넓어집니다. 가격이 반드시 떨어진다고 단정할 수는 없지만, 같은 노선에서 선택지가 늘어나는 것만으로도 더 나은 조합을 찾을 확률이 높아집니다.",
        ],
      },
      {
        heading: "1월 2~4일이 비어 있는 이유",
        paragraphs: [
          "연휴가 끝나면 출장 수요도 함께 줄어듭니다. 항공사는 빈 좌석을 채우기 위해 운임을 조정하고, 숙소도 주말 요금을 평일 요금으로 되돌립니다. 특히 1월 첫 주는 겨울 방학이 끝나는 시기와 겹쳐 가족 단위 수요도 빠집니다.",
          "반대로 1월 중순 이후는 설 연휴 준비가 시작됩니다. 그래서 1월 초의 짧은 틈이 상대적으로 조용합니다.",
        ],
        list: [
          "1월 1일 — 가장 붐빔, 가격 최고점",
          "1월 2~4일 — 수요가 빠지는 구간",
          "1월 중순 — 설 연휴 준비로 다시 상승",
          "1월 말 — 설 연휴 직전, 가장 비쌈",
        ],
      },
      {
        heading: "항공권은 '출발일'보다 '귀국일'로 비교합니다",
        paragraphs: [
          "같은 출발일이라도 귀국일을 하루 옮기면 가격이 크게 달라집니다. 검색할 때는 출발일을 고정하고 귀국일을 하루씩 움직여 보세요. 대개 가장 싼 조합이 눈에 보입니다.",
          "왕복 검색과 편도 검색을 함께 해 보는 것도 방법입니다. 같은 항공사라도 왕복으로 묶을 때와 따로 살 때 가격이 다르고, 이 차이는 노선에 따라 방향이 반대일 수도 있습니다.",
        ],
      },
      {
        heading: "숙소는 체크인 요일을 봅니다",
        paragraphs: [
          "숙소 요금은 날짜보다 요일에 더 민감한 경우가 많습니다. 금·토 체크인은 비싸고, 일·월 체크인이 상대적으로 낮습니다. 3박을 잡는다면 체크인 요일을 하루 옮기는 것만으로 총액이 달라집니다.",
          "다만 1월 초에는 일부 숙소가 연휴 최소 숙박일수를 설정합니다. 예약 화면에서 최소 숙박 조건이 있는지 확인하세요.",
        ],
      },
      {
        heading: "1월 초에 떠날 때 확인할 세 가지",
        paragraphs: [
          "첫째, 현지 휴무입니다. 1월 1일은 많은 나라가 공휴일이라 상점과 식당이 닫습니다. 도착일이 1월 1일이면 저녁 식사 장소를 미리 확인해 두세요.",
          "둘째, 겨울 날씨로 인한 지연입니다. 북반구 노선은 눈과 결빙으로 출발이 밀릴 수 있습니다. 환승이 있는 일정이라면 최소 2시간 이상 여유를 두세요.",
          "셋째, 귀국 후 일정입니다. 1월 2일에 떠나면 귀국이 주중이 됩니다. 회사 일정과 겹치지 않는지 먼저 확인하는 편이 좋습니다.",
        ],
        list: [
          "현지 1월 1일 휴무 확인",
          "환승 대기 2시간 이상",
          "귀국일과 업무 일정 확인",
        ],
      },
    ],
    relatedCountries: ["jp", "th", "vn"],
    relatedDeals: ["skyscanner-flight", "booking-stay", "airalo-esim"],
  },
  {
    slug: "winter-carryon-weight",
    category: { ko: "준비물", en: "Packing" },
    title: {
      ko: "겨울 여행 캐리어, 무게를 줄이는 다섯 가지",
      en: "Five ways to cut the weight of a winter suitcase",
    },
    deck: {
      ko: "겨울 옷은 부피와 무게가 모두 큽니다. 위탁 수하물 한도를 넘기지 않으면서 따뜻하게 지내는 방법을 정리했습니다.",
      en: "Winter clothes are bulky and heavy. How to stay warm without paying an overweight fee.",
    },
    publishedAt: "2026-12-14",
    minutes: 5,
    images: [
      "/blog-images/blog-prep-1.jpg",
      "/blog-images/blog-prep-2.jpg",
      "/blog-images/blog-prep-3.jpg",
    ],
    sections: [
      {
        heading: "결론부터: 겉옷은 입고, 안은 얇게 여러 겹",
        paragraphs: [
          "겨울 여행에서 무게를 만드는 것은 대개 겉옷과 신발입니다. 두꺼운 코트 두 벌을 챙기면 캐리어 절반이 사라집니다. 대신 얇은 층을 여러 겹 쌓으면 같은 보온을 훨씬 가볍게 얻을 수 있습니다.",
          "입고 타는 겉옷은 무게에 포함되지 않는 경우가 많습니다. 항공사 규정은 다르지만, 가장 두꺼운 겉옷을 입고 이동하는 것이 가장 확실한 방법입니다.",
        ],
      },
      {
        heading: "① 레이어는 세 겹이면 충분합니다",
        paragraphs: [
          "안쪽은 땀을 빼는 얇은 기능성, 가운데는 보온(플리스·니트), 바깥은 바람을 막는 겉옷. 이 세 겹이면 영하 5도 안팎까지 대부분 커버됩니다. 네 겹째부터는 무게만 늘고 움직이기 불편해집니다.",
        ],
      },
      {
        heading: "② 신발은 두 켤레가 최대입니다",
        paragraphs: [
          "겨울 신발은 무겁습니다. 한 켤레는 신고, 한 켤레만 챙기세요. 두 켤레를 챙길 때는 무거운 쪽을 신고 가는 편이 유리합니다. 양말은 두꺼운 것 두 켤레보다 얇은 것 네 켤레가 따뜻하고 빨리 마릅니다.",
        ],
      },
      {
        heading: "③ 압축팩은 부피를 줄이지 무게를 줄이지 않습니다",
        paragraphs: [
          "압축팩은 부피를 줄여 주지만 무게는 그대로입니다. 위탁 수하물의 무게 제한에 걸리는 경우에는 도움이 되지 않습니다. 대신 기내 반입 가방에 넣을 때 유용합니다.",
        ],
      },
      {
        heading: "④ 세면도구와 소모품은 현지에서",
        paragraphs: [
          "샴푸·린스·바디워시는 대부분 숙소에 있습니다. 100ml 규정을 맞추느라 작은 통을 여러 개 챙기면 부피만 늘어납니다. 대신 상비약과 보습제는 챙기세요. 겨울 건조한 곳에서는 피부가 먼저 문제를 일으킵니다.",
        ],
        list: [
          "숙소 제공 여부 먼저 확인",
          "상비약·보습제는 필수",
          "액체류는 기내용 소량만",
        ],
      },
      {
        heading: "⑤ 출발 전에 한 번 저울에 올립니다",
        paragraphs: [
          "집에서 체중계로 캐리어를 들고 재는 것만으로도 공항에서의 당황을 막을 수 있습니다. 항공사 무게 제한은 노선과 운임에 따라 다르므로, 예약 확인서에서 정확한 수치를 확인하세요. 초과 요금은 현장에서 결제해야 하고, 금액이 작지 않은 경우가 많습니다.",
        ],
      },
    ],
    relatedCountries: ["jp", "fr", "it"],
    relatedDeals: ["skyscanner-flight", "agoda-stay", "airalo-esim"],
  },
  {
    slug: "sick-abroad-first-steps",
    category: { ko: "안전·보험", en: "Safety & insurance" },
    title: {
      ko: "해외에서 아플 때, 가장 먼저 해야 할 세 가지",
      en: "Sick abroad: the first three things to do",
    },
    deck: {
      ko: "여행 중 몸이 아프면 순서가 중요합니다. 병원 선택, 보험사 연락, 서류 확보 순서를 정리했습니다. 이 순서를 바꾸면 청구가 어려워질 수 있습니다.",
      en: "When you get sick abroad, order matters: hospital, insurer, paperwork. Do them in the wrong order and a claim gets harder.",
    },
    publishedAt: "2026-12-14",
    minutes: 6,
    images: [
      "/blog-images/blog-codes-1.jpg",
      "/blog-images/blog-codes-2.jpg",
      "/blog-images/blog-codes-3.jpg",
    ],
    sections: [
      {
        heading: "결론부터: 보험사에 먼저 연락합니다",
        paragraphs: [
          "많은 분이 병원부터 찾습니다. 급하면 그게 맞습니다. 다만 생명이 위급한 상황이 아니라면, 병원에 가기 전에 보험사 긴급 연락처로 전화하는 편이 좋습니다. 보험사가 지정 병원을 안내하고, 그 병원에서 치료받아야 보장이 되는 상품이 많기 때문입니다.",
          "이 한 통이 나중의 서류 싸움을 줄입니다. 보험사는 통화 기록과 안내 내역을 남기고, 그 기록이 청구 때 근거가 됩니다.",
        ],
        list: [
          "1. 보험사 긴급 연락처 (24시간)",
          "2. 지정 병원 확인",
          "3. 진료·영수증·진단서 확보",
        ],
      },
      {
        heading: "병원에서는 서류를 먼저 요청합니다",
        paragraphs: [
          "진료가 끝나면 영수증만 받고 나오는 경우가 많습니다. 청구에 필요한 서류는 보험사마다 다르지만, 대개 진단서(또는 진료 확인서), 영수증 원본, 처방전 사본입니다. 현지어 서류는 번역이 필요할 수 있으니, 가능하면 영문 서류를 요청하세요.",
          "응급실을 갔다면 퇴원 요약지(discharge summary)를 꼭 받으세요. 나중에 다시 요청하기 어렵습니다.",
        ],
      },
      {
        heading: "카드사 보험이 겹쳐 있을 수 있습니다",
        paragraphs: [
          "해외여행에서 결제한 항공권이나 숙박에 카드사 보험이 자동으로 붙는 경우가 있습니다. 여행자 보험과 중복되면 한쪽만 청구되거나, 실제로는 두 개가 함께 적용되기도 합니다. 청구 전에 카드사에 확인해 보세요.",
        ],
      },
      {
        heading: "현지 약은 이름이 다릅니다",
        paragraphs: [
          "같은 성분이라도 나라마다 상품명이 다릅니다. 복용 중인 약이 있다면 성분명을 적어 두고, 여행 전에 영문 처방전을 준비하세요. 감기약·소화제 정도는 현지 약국에서 살 수 있지만, 항생제는 처방이 필요합니다.",
        ],
      },
      {
        heading: "귀국 후 청구는 시간이 걸립니다",
        paragraphs: [
          "청구 서류를 모아 귀국 후 제출하면 처리에 몇 주가 걸립니다. 영수증 원본을 잃지 않도록 사진을 먼저 찍어 두고, 제출 서류 목록을 보험사에서 확인하세요. 청구 기한이 정해져 있는 상품도 있으니 여행 전에 약관에서 확인해 두는 편이 안전합니다.",
        ],
      },
    ],
    relatedCountries: ["th", "vn", "us"],
    relatedDeals: ["airalo-esim", "booking-stay", "skyscanner-flight"],
  },
];
