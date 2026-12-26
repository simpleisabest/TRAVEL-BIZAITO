import type { CountryCode } from "@/data/countries";
import type { Localized } from "@/i18n";
import { posts1212 } from "./posts-1212";
import { posts1213 } from "./posts-1213";
import { posts1214 } from "./posts-1214";
import { postsToast1216 } from "./posts-1216-toast";
import { posts1217 } from "./posts-1217";
import { posts1217b } from "./posts-1217-b";
import { posts1218 } from "./posts-1218";
import { posts1219 } from "./posts-1219";
import { posts1219B } from "./posts-1219-b";
import { posts1220 } from "./posts-1220";
import { posts1220B } from "./posts-1220-b";
import { posts1220C } from "./posts-1220-c";
import { posts1221 } from "./posts-1221";
import { posts1221B } from "./posts-1221-b";
import { posts1226 } from "./posts-1226";
import { posts1227 } from "./posts-1227";
import { applyPostUpgrade } from "./upgrade-2026-12";
import { applyPostUpgrade2 } from "./upgrade-2026-12-p2";
import { applyPostUpgrade3 } from "./upgrade-2026-12-p3";

export type PostSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Post = {
  slug: string;
  category: Localized;
  title: Localized;
  deck: Localized;
  publishedAt: string;
  updatedAt?: string;
  minutes: number;
  images: string[];
  sections: PostSection[];
  relatedCountries: CountryCode[];
  relatedDeals: string[];
};

const BASE_POSTS: readonly Post[] = [
  {
    slug: "winter-trip-december",
    category: { ko: "여행지", en: "Destinations" },
    title: { ko: "12월에 떠나기 좋은 곳 7곳 — 추위를 피할지, 즐길지부터 정하세요", en: "Seven trips for December — decide first whether you want the cold" },
    deck: {
      ko: "12월 여행은 목적지보다 '체온'이 먼저입니다. 따뜻한 남쪽 4곳과 추위를 즐기는 3곳으로 나눠, 비행시간과 3박4일 예상 경비를 함께 적었습니다.",
      en: "In December the plan follows temperature, not taste. Four warm-weather picks and three cold-weather ones, with flight time and a 3-night cost estimate.",
    },
    publishedAt: "2026-12-08",
    minutes: 7,
    images: [
      "/blog-images/blog-winter-2.jpg",
      "/blog-images/blog-winter-3.jpg",
      "/blog-images/blog-winter-4.jpg",
    ],
    sections: [
      {
        heading: "먼저 정할 것: 따뜻한 곳인가, 눈이 있는 곳인가",
        paragraphs: [
          "12월 여행에서 실패가 나는 지점은 대부분 날씨입니다. 같은 3박4일이라도 낮 기온이 30도인 곳과 영하 10도인 곳은 준비물도, 하루 동선도, 예산도 완전히 다릅니다. 그래서 목적지를 고르기 전에 '따뜻한 남쪽'과 '눈이 있는 북쪽' 중 어느 쪽인지 먼저 정하는 편이 빠릅니다.",
          "아래 일곱 곳은 비행시간과 3박4일 1인 예상 경비를 같은 기준으로 계산한 것입니다. 항공·숙소·식비·교통·액티비티를 나눠 더한 값이고, 환율과 성수기 요금에 따라 달라질 수 있습니다. 각 나라 가이드에서 조건을 바꿔 다시 계산할 수 있습니다.",
        ],
      },
      {
        heading: "따뜻한 쪽 ① 베트남 호이안 — 5시간, 3박4일 약 90만원",
        paragraphs: [
          "12월 호이안은 낮 26도 안팎으로 걷기 좋습니다. 올드타운은 자전거로 반나절이면 돌 수 있고, 해질 무렵 투본 강에 등불을 띄우는 배가 나갑니다. 음력 14일에는 거리의 전등을 끄고 등불만 켜는 날이라 일정이 겹치면 좋습니다.",
          "비행시간이 짧고 물가가 낮아 3박4일 예산이 100만원 아래로 내려옵니다. 대신 시내 이동은 호출 앱을 쓰는 편이 안전하고, 소액 현금을 나눠 들고 다니세요.",
        ],
      },
      {
        heading: "따뜻한 쪽 ② 태국 방콕 — 6시간, 약 100만원",
        paragraphs: [
          "12월 방콕은 우기가 끝나 가장 쾌적한 시기입니다. 낮에는 사원, 해질 무렵에는 짜오프라야 강 페리, 밤에는 야시장으로 이어지는 동선이 단순하고 강합니다.",
          "주의할 점은 사원 복장입니다. 어깨와 무릎을 가리는 옷이 없으면 입장이 막히는 곳이 많습니다. 얇은 긴팔을 가방에 넣어 두면 하루가 편합니다.",
        ],
      },
      {
        heading: "따뜻한 쪽 ③ 대만 타이베이 — 2시간 30분, 약 80만원",
        paragraphs: [
          "가장 짧게 다녀올 수 있는 곳입니다. 금요일 밤 출발해 월요일 새벽에 돌아오는 일정도 가능하고, 지하철과 기차만으로 시내와 근교(지우펀·스펀)를 다 볼 수 있습니다.",
          "12월 타이베이는 비가 잦습니다. 우산은 현지에서 사는 편이 싸고, 온천(베이터우)을 일정에 넣으면 비 오는 날도 하루가 살아납니다.",
        ],
      },
      {
        heading: "따뜻한 쪽 ④ 호주 시드니 — 10시간, 약 200만원",
        paragraphs: [
          "남반구라 12월이 한여름입니다. 오페라하우스와 하버브리지, 본다이 비치까지 대중교통으로 이어지고, 크리스마스 시즌이라 도심 분위기도 다릅니다.",
          "비행시간이 길어 3박4일은 체력적으로 빠듯합니다. 일정을 5박 이상으로 늘릴 수 없다면 시드니 한 도시만 보는 편이 낫습니다.",
        ],
      },
      {
        heading: "추운 쪽 ① 일본 홋카이도 — 3시간, 약 110만원",
        paragraphs: [
          "2월 삿포로 눈축제가 유명하지만 12월에도 설경과 온천은 충분합니다. 노보리베쓰·조잔케이 같은 온천 지역은 눈이 쌓인露天탕(노천탕)으로 겨울에 가장 잘 어울립니다.",
          "12월 홋카이도는 영하 10도 아래로 내려가는 날이 있습니다. 방한용 장갑과 미끄럼 방지 신발이 없으면 거리 이동이 힘들어집니다.",
        ],
      },
      {
        heading: "추운 쪽 ② 일본 도쿄 — 2시간 30분, 약 100만원",
        paragraphs: [
          "12월 도쿄는 건조하고 맑은 날이 많아 걷기 좋습니다. 일루미네이션 시즌이라 저녁 동선이 화려하고, 연말에는 상점 휴무가 있어 12월 31일~1월 2일은 미리 확인해야 합니다.",
          "예산을 줄이려면 숙소를 야마노테선 바깥으로 잡고, 하루 한 번은 편의점·정식당으로 해결하는 방식이 효과가 큽니다.",
        ],
      },
      {
        heading: "추운 쪽 ③ 프랑스 파리 — 14시간, 약 200만원",
        paragraphs: [
          "12월 파리는 관광객이 줄고 박물관 예약이 수월해집니다. 대신 해가 짧아 오후 4시면 어두워지므로, 야외 일정은 오전에 몰아 넣는 편이 좋습니다.",
          "연말에는 일부 식당이 문을 닫고, 1월 1일에는 대부분의 상점이 쉽니다. 항공권은 12월 중순 이후 급격히 오르니 일정이 정해지면 일찍 잡으세요.",
        ],
      },
      {
        heading: "예산을 실제로 줄이는 순서",
        paragraphs: [
          "같은 목적지라도 항공·숙소·액티비티 순서로 줄이는 효과가 다릅니다. 항공은 날짜를 하루 옮기는 것만으로 20만원 이상 차이가 나고, 숙소는 등급을 한 단계 낮추면 3박에 10만~20만원이 줄어듭니다. 액티비티는 하루 한 개로 제한해도 만족도가 크게 떨어지지 않습니다.",
          "반대로 식비는 줄이기 어렵습니다. 하루 세 끼 중 두 끼를 현지 식당에서 먹는 것을 기본으로 잡고, 한 끼만 편의점·마트로 바꾸는 방식이 현실적입니다.",
        ],
        list: [
          "항공: 출발일을 하루 앞뒤로 옮겨 최저가 확인",
          "숙소: 역에서 1~2정거장 바깥, 조식 포함 여부 비교",
          "액티비티: 하루 1개, 나머지는 무료 산책·시장",
          "교통: 1일권·교통카드 vs 편도권 계산",
          "식비: 두 끼는 현지식, 한 끼는 마트",
        ],
      },
    ],
    relatedCountries: ["vn", "th", "tw", "jp", "au", "fr"],
    relatedDeals: ["skyscanner-flight", "booking-stay", "airalo-esim"],
  },
  {
    slug: "japan-3nights-budget",
    category: { ko: "예산", en: "Budget" },
    title: { ko: "일본 3박4일, 실제로 얼마 나올까 — 항목별로 뜯어보기", en: "Japan for 3 nights: taking the cost apart, line by line" },
    deck: {
      ko: "항공 34만원, 숙소 3박 31만 5천원, 식비 20만 8천원… 합계 110만원이 나오는 계산 과정을 그대로 공개합니다. 어디를 줄이면 얼마가 빠지는지도 함께.",
      en: "Flights 340k won, three nights of lodging 315k, food 208k — the full arithmetic behind a 1.1M won total, and what each cut saves.",
    },
    publishedAt: "2026-12-08",
    minutes: 6,
    images: [
      "/blog-images/blog-japan-budget-1.jpg",
      "/blog-images/blog-japan-budget-2.jpg",
      "/blog-images/blog-japan-budget-3.jpg",
    ],
    sections: [
      {
        heading: "계산 기준을 먼저 밝힙니다",
        paragraphs: [
          "아래 숫자는 1인 기준, 3박4일, '균형' 스타일(3성급 숙소, 하루 한 번은 제대로 된 식사)로 계산한 예상치입니다. 항공은 한국 출발 왕복, 숙소는 1박 요금, 식비·교통·액티비티는 1일 요금입니다.",
          "환율과 성수기 요금에 따라 실제 결제 금액은 달라집니다. 다만 항목별 비중은 크게 흔들리지 않아서, 어디를 줄여야 효과가 큰지 판단하는 데는 쓸 수 있습니다.",
        ],
      },
      {
        heading: "1. 항공 34만원 — 날짜가 가격을 정합니다",
        paragraphs: [
          "도쿄·오사카 왕복은 성수기와 비수기 차이가 큽니다. 같은 주에도 금요일 출발과 화요일 출발이 10만원 이상 벌어지는 경우가 흔합니다.",
          "수하물이 빠진 최저가 항공권은 3박4일 여행에서 오히려 손해가 되기 쉽습니다. 캐리어를 부칠 계획이라면 위탁 수하물 포함 가격으로 다시 비교하세요.",
        ],
      },
      {
        heading: "2. 숙소 31만 5천원 — 3박 × 10만 5천원",
        paragraphs: [
          "도쿄 기준으로 역에서 걸어서 10분 이내 비즈니스 호텔 1박이 대략 10만~13만원, 교토·오사카는 조금 낮습니다. 3성급을 기준으로 잡았습니다.",
          "숙소는 위치가 일정의 절반입니다. 같은 가격이면 환승이 적은 역을 고르세요. 하루에 두 번씩 환승하면 4일 동안 이동 시간이 두 시간 이상 늘어납니다.",
        ],
      },
      {
        heading: "3. 식비 20만 8천원 — 하루 5만 2천원",
        paragraphs: [
          "아침 편의점(3천~5천원), 점심 정식당(8천~1만 2천원), 저녁 이자카야나 라멘(1만 5천~2만 5천원)을 섞은 값입니다.",
          "일본은 점심과 저녁 가격 차이가 큽니다. 같은 가게라도 점심 세트가 저녁보다 30~40% 싼 경우가 많아, 제대로 먹고 싶은 곳은 점심에 넣는 편이 좋습니다.",
        ],
      },
      {
        heading: "4. 교통 6만 8천원 — 하루 1만 7천원",
        paragraphs: [
          "도쿄 지하철 편도 요금은 짧은 구간 180엔 안팎, 시내 횡단은 300엔 안팎입니다. 하루 4~5회 이동을 기준으로 잡았습니다.",
          "1일권이 항상 이득은 아닙니다. 하루에 3회 이하로 움직이는 날은 그냥 교통카드로 타는 편이 쌉니다. 신칸센을 쓴다면 이 항목이 별도로 3만~5만원 늘어납니다.",
        ],
      },
      {
        heading: "5. 액티비티 8만 4천원 — 하루 2만 1천원",
        paragraphs: [
          "사찰 입장료는 대부분 500엔 이하이고, 미술관·전망대는 1,000~2,500엔입니다. 하루에 유료 시설 하나만 넣는 기준입니다.",
          "무료로도 좋은 곳이 많습니다. 도쿄도청 전망실, 공원, 시장 구경은 비용이 들지 않으면서 하루를 채워 줍니다.",
        ],
      },
      {
        heading: "합계 110만원 — 그리고 줄이는 순서",
        paragraphs: [
          "항공 340,000 + 숙소 315,000 + 식비 208,000 + 교통 68,000 + 액티비티 84,000 = 1,015,000원. 여기에 예비비 8%(88,000원)를 더해 1,103,000원이 나옵니다. 대략 110만원입니다.",
          "여기서 20만원을 줄인다면 순서는 이렇습니다. ① 항공 날짜를 옮겨 10만원 ② 숙소를 한 정거장 바깥으로 옮겨 6만원 ③ 액티비티를 격일로 바꿔 4만원. 식비를 먼저 줄이면 여행의 재미가 가장 크게 깎입니다.",
        ],
        list: [
          "알뜰 스타일로 바꾸면 약 78만원까지 내려갑니다",
          "여유 스타일은 약 168만원입니다",
          "신칸센을 넣으면 교통비가 3만~5만원 늘어납니다",
        ],
      },
    ],
    relatedCountries: ["jp"],
    relatedDeals: ["skyscanner-flight", "agoda-stay", "klook-japan", "airalo-esim"],
  },
  {
    slug: "booking-order",
    category: { ko: "예약", en: "Booking" },
    title: { ko: "항공·숙소·투어, 어떤 순서로 예약해야 손해가 없나", en: "Flights, stays, tours — the order that avoids losses" },
    deck: {
      ko: "예약 순서를 잘못 잡으면 취소 수수료만 나갑니다. 날짜가 고정되는 순서대로, 무료 취소 기간을 완충재로 쓰는 방법을 정리했습니다.",
      en: "Book in the order things become fixed, and use free-cancellation windows as a buffer. A short, practical sequence.",
    },
    publishedAt: "2026-12-08",
    minutes: 5,
    images: [
      "/blog-images/blog-codes-1.jpg",
      "/blog-images/blog-codes-2.jpg",
      "/blog-images/blog-codes-3.jpg",
      "/blog-images/blog-codes-4.jpg",
    ],
    sections: [
      {
        heading: "원칙: 가장 되돌리기 어려운 것부터",
        paragraphs: [
          "예약은 '취소가 어려운 것'부터 잡습니다. 항공이 대표적입니다. 항공권은 날짜가 고정되고 변경 수수료가 큰 반면, 숙소는 무료 취소 조건이 붙는 상품이 많고, 투어·입장권은 대체로 날짜를 바꿀 수 있습니다.",
          "그래서 순서는 항공 → 숙소 → 입장권·투어 → 통신·보험 순이 됩니다. 이 순서를 지키면 중간에 일정이 흔들려도 손실이 작습니다.",
        ],
        list: [
          "1단계: 항공권 (날짜 확정, 변경 수수료 확인)",
          "2단계: 숙소 (무료 취소 마감일을 달력에 기록)",
          "3단계: 입장권·투어 (날짜 지정 상품은 마지막)",
          "4단계: eSIM·보험 (출발 2주 전)",
        ],
      },
      {
        heading: "무료 취소는 '시간을 사는' 장치입니다",
        paragraphs: [
          "숙소를 먼저 잡을 때는 무료 취소 조건을 우선하세요. 가격이 5% 비싸더라도, 항공 일정이 바뀌었을 때 그대로 취소할 수 있으면 손실이 없습니다.",
          "무료 취소 마감일은 보통 도착 2~7일 전입니다. 예약 직후 마감일을 캘린더에 넣고, 그날 하루 전에 일정을 다시 점검하는 습관만으로 대부분의 사고를 막을 수 있습니다.",
        ],
      },
      {
        heading: "항공권에서 꼭 확인할 세 가지",
        paragraphs: [
          "첫째, 공항 이름입니다. 같은 도시에 공항이 두 개 이상이면 도착 공항에 따라 시내 이동 시간이 한 시간 이상 차이 납니다. 둘째, 환승 시간입니다. 90분 미만이면 짐이 따라오지 않을 위험이 커집니다. 셋째, 위탁 수하물 포함 여부입니다.",
          "가격만 보고 고르면 이 세 가지에서 추가 비용이 생겨, 결국 더 비싼 항공권과 같은 금액이 되는 경우가 흔합니다.",
        ],
      },
      {
        heading: "투어·입장권은 '시간 지정' 여부로 나눕니다",
        paragraphs: [
          "루브르, 콜로세움, 알함브라, 사그라다 파밀리아처럼 시간 지정제인 곳은 하루의 뼈대를 정합니다. 이 티켓은 여행 2~4주 전에 잡고, 그 시간에 맞춰 그날 일정을 짜세요.",
          "반대로 자유 입장권·교통패스는 미리 사 두면 현장 줄을 줄여 줍니다. 다만 사용 개시일 기준으로 기간이 흐르므로, 여행 첫날부터 쓸 계획인지 확인해야 합니다.",
        ],
      },
      {
        heading: "복사해 두면 현장에서 쓰는 메모",
        paragraphs: [
          "예약 확인서는 캡처보다 텍스트가 편합니다. 항공편명, 예약 번호, 체크인 시간, 취소 마감일을 한 파일에 모아 두고 오프라인에서도 열리게 저장하세요.",
          "이 사이트의 할인·제휴 카드에는 '정보 복사' 버튼이 있습니다. 복사되는 내용은 마크다운 기호 없이 정리된 순수 텍스트라, 예약창이나 메신저에 그대로 붙여 넣을 수 있습니다.",
        ],
      },
    ],
    relatedCountries: ["jp", "fr", "it"],
    relatedDeals: ["booking-stay", "skyscanner-flight", "klook-europe", "myrealtrip-activity"],
  },
  {
    slug: "winter-camping-checklist",
    category: { ko: "캠핑", en: "Camping" },
    title: { ko: "동계 캠핑 첫 도전 — 장비와 순서, 그리고 사고를 막는 세 가지", en: "First winter camping: gear, sequence, and three ways to stay safe" },
    deck: {
      ko: "12월 캠핑은 텐트보다 침낭과 매트가 중요합니다. 처음 겨울 캠핑을 준비할 때 실제로 필요한 장비와, 일산화탄소·결로·저체온증을 피하는 방법을 정리했습니다.",
      en: "In December the sleeping bag and mat matter more than the tent. The gear you actually need, plus how to avoid CO poisoning, condensation and hypothermia.",
    },
    publishedAt: "2026-12-08",
    minutes: 8,
    images: [
      "/blog-images/blog-camping-1.jpg",
      "/blog-images/blog-camping-2.jpg",
      "/blog-images/blog-camping-3.jpg",
      "/blog-images/blog-camping-4.jpg",
    ],
    sections: [
      {
        heading: "겨울 캠핑의 핵심은 '바닥'입니다",
        paragraphs: [
          "여름 캠핑은 텐트가 중심이지만, 겨울에는 땅에서 올라오는 냉기가 체감 온도를 결정합니다. 매트의 R값(단열성)이 4 이상이면 겨울용으로 볼 수 있고, 2~3은 봄·가을용입니다.",
          "침낭은 '한계 온도'가 아니라 '쾌적 온도'를 기준으로 고르세요. 쾌적 온도 -5도짜리 침낭은 영하 5도에서 잠들 수 있다는 뜻이지, 편안하다는 뜻이 아닙니다. 실제 기온보다 5도 낮은 제품을 권합니다.",
        ],
        list: [
          "4계절 텐트 또는 동계용 이너텐트",
          "매트 R값 4 이상 (에어매트 + 발포매트 조합도 가능)",
          "침낭 쾌적 온도 -10도 이하",
          "난로·스토브(사용 설명서의 환기 조건 필수 확인)",
        ],
      },
      {
        heading: "사고를 막는 세 가지",
        paragraphs: [
          "첫째, 일산화탄소입니다. 텐트 안에서 숯·가스 난로를 켜고 자면 위험합니다. 제품이 '텐트 내 사용 가능'이라고 표시돼 있어도 환기 없이 밤새 켜 두는 것은 피하세요. 휴대용 일산화탄소 경보기를 텐트 안에 두면 훨씬 안전합니다.",
          "둘째, 결로입니다. 사람이 자면 시간당 상당량의 수분을 내보냅니다. 텐트 안쪽이 젖으면 다음 날 체온이 급격히 떨어집니다. 환기구를 완전히 닫지 말고, 젖은 옷은 텐트 밖에 두세요.",
          "셋째, 저체온증입니다. 술을 마시면 혈관이 확장돼 잠깐 따뜻하게 느껴지지만 체온은 더 빨리 떨어집니다. 잠들기 전 따뜻한 물을 마시고, 여분의 마른 양말을 준비하세요.",
        ],
      },
      {
        heading: "장비는 '입는 것'부터",
        paragraphs: [
          "텐트보다 먼저 챙길 것은 입는 것입니다. 겨울 캠핑에서 추위를 느끼는 시간은 대부분 잠자기 전과 아침입니다. 보온 내의, 플리스, 방수·방풍 외투를 겹쳐 입는 3레이어 방식이 기본입니다.",
          "장갑은 두 켤레를 권합니다. 얇은 장갑으로 조리하고, 두꺼운 장갑으로 이동합니다. 젖은 장갑은 손을 가장 빨리 얼게 만듭니다.",
        ],
      },
      {
        heading: "예약과 자리 고르기",
        paragraphs: [
          "국내 캠핑장은 대부분 온라인 예약제입니다. 겨울에도 주말은 빨리 차므로 2~4주 전에 예약하세요. 예약 전에 전기 사용 가능 여부, 온수 샤워 운영 시간, 화장실 난방 여부를 확인하면 만족도가 크게 달라집니다.",
          "자리는 바람을 막아 주는 숲 쪽이 좋고, 계곡 바로 옆은 밤에 더 춥습니다. 텐트는 경사 없는 곳에, 배수로를 피해 세우세요.",
        ],
      },
      {
        heading: "첫 겨울 캠핑 추천 순서",
        paragraphs: [
          "처음이라면 오토캠핑장에서 1박으로 시작하세요. 차에서 10m 이내면 장비를 잘못 챙겨도 보완할 수 있습니다. 익숙해지면 2박으로 늘리고, 그다음에 백패킹을 생각하세요.",
          "12월에는 해가 5시면 지므로 도착 시간을 오후 2시 이전으로 잡는 것이 좋습니다. 어두워진 뒤 텐트를 세우는 것이 초보가 가장 많이 하는 실수입니다.",
        ],
        list: [
          "1박 오토캠핑 → 2박 → 동계 백패킹 순서로 난이도를 올리기",
          "도착은 오후 2시 이전, 철수는 오전 중",
          "물은 텐트 안에 두면 얼 수 있으니 차 안에 보관",
        ],
      },
    ],
    relatedCountries: ["kr"],
    relatedDeals: ["goodchoice-domestic", "myrealtrip-stay", "hertz-car"],
  },
  {
    slug: "festival-calendar",
    category: { ko: "축제", en: "Festivals" },
    title: { ko: "축제 달력 — 1월부터 12월까지, 미리 날짜를 비워 두는 여행", en: "A festival calendar from January to December" },
    deck: {
      ko: "축제는 날짜가 해마다 바뀝니다. 그래서 '몇 월에 어디로'만 정해 두고, 항공과 숙소는 주최 측 발표 뒤에 잡는 방식이 안전합니다. 월별로 대표 축제를 정리했습니다.",
      en: "Festival dates shift each year, so fix the month and destination first, then book flights and rooms once the organiser announces. Here is the year, month by month.",
    },
    publishedAt: "2026-12-08",
    minutes: 6,
    images: [
      "/blog-images/blog-festival-1.jpg",
      "/blog-images/blog-festival-2.jpg",
      "/blog-images/blog-festival-3.jpg",
      "/blog-images/blog-festival-4.jpg",
    ],
    sections: [
      {
        heading: "축제 여행의 순서: 월 → 도시 → 발표 → 예약",
        paragraphs: [
          "축제를 목적으로 여행을 잡을 때 가장 흔한 실수는 날짜를 먼저 확정하는 것입니다. 대부분의 축제는 해마다 날짜가 달라지고, 날씨에 따라 일정이 바뀌기도 합니다.",
          "그래서 순서는 이렇게 잡는 편이 안전합니다. ① 가고 싶은 축제의 '월'을 정한다 ② 그 도시의 항공·숙소 가격대를 미리 본다 ③ 주최 측이 날짜를 발표하면 바로 예약한다. 숙소는 무료 취소로 먼저 잡아 두는 것도 방법입니다.",
        ],
      },
      {
        heading: "1~3월: 얼음과 불, 그리고 꽃",
        paragraphs: [
          "1월에는 강원 화천 산천어축제가 대표적입니다. 얼음낚시와 맨손잡기 체험이 중심이고, 방한 장비가 필수입니다. 같은 달 일본 야마가타 긴잔 온천은 눈 내린 거리에 가스등이 켜지는 풍경으로 유명합니다.",
          "2월은 삿포로 눈축제와 대만 등불축제, 베네치아 카니발이 겹칩니다. 3월에는 스페인 발렌시아의 라스 파야스와 한국의 진해 군항제(벚꽃 개화에 맞춰 변동)가 이어집니다.",
        ],
      },
      {
        heading: "4~6월: 물과 꽃의 계절",
        paragraphs: [
          "4월 태국 송크란은 전국이 물놀이가 됩니다. 방수 가방과 여벌 옷이 필수이고, 이 기간에는 항공·숙소 가격이 함께 오릅니다. 스페인 세비야의 4월 축제도 같은 달이라 유럽 여행자와 겹칩니다.",
          "5월은 한국 보성 다향대축제, 호주 비비드 시드니(5~6월)가 있습니다. 6월은 베트남 다낭 불꽃축제(해마다 개최 여부 확인)와 유럽의 야외 공연 시즌이 시작됩니다.",
        ],
      },
      {
        heading: "7~9월: 여름 축제의 정점",
        paragraphs: [
          "7월은 일본 스미다 강 불꽃축제, 프랑스 아비뇽 페스티벌·바스티유의 날, 이탈리아 시에나 팔리오, 스페인 산 페르민이 몰립니다. 유럽은 이 시기에 숙소 가격이 가장 높습니다.",
          "8월은 시에나 팔리오 두 번째 경기와 휴가철이 겹칩니다. 9월은 싱가포르 그랑프리(9~10월)와 한국의 초가을 축제들이 시작됩니다.",
        ],
      },
      {
        heading: "10~12월: 단풍, 등불, 연말",
        paragraphs: [
          "10월은 단풍철이라 일본·한국의 산과 고궁이 붐빕니다. 11월은 태국 러이끄라통·치앙마이 이펭, 한국 부산 불꽃축제, 호주 멜버른 컵이 있습니다.",
          "12월은 서울 빛초롱축제와 타이베이 101 카운트다운, 세계 주요 도시의 연말 불꽃이 이어집니다. 연말은 항공권이 1년 중 가장 비싼 시기이므로, 11월 초에는 예약을 마치는 편이 좋습니다.",
        ],
      },
      {
        heading: "축제 여행에서 꼭 확인할 것",
        paragraphs: [
          "축제장 주변은 교통이 통제됩니다. 숙소를 축제장 안쪽에 잡으면 오히려 이동이 불편할 수 있으니, 도보 20~30분 또는 지하철 두 정거장 거리를 권합니다.",
          "날짜와 운영 여부는 주최 측 공식 공지가 유일한 기준입니다. 이 사이트의 축제 정보도 '매년 몇 월' 수준으로만 적고, 정확한 날짜는 단정하지 않습니다.",
        ],
        list: [
          "주최 측 공식 공지 확인",
          "숙소는 축제장에서 도보 20~30분",
          "귀가 동선은 대중교통 막차 시간 확인",
        ],
      },
    ],
    relatedCountries: ["kr", "jp", "th", "tw", "fr", "it", "es"],
    relatedDeals: ["skyscanner-flight", "booking-stay", "klook-europe"],
  },
  {
    slug: "pre-trip-prep",
    category: { ko: "준비물", en: "Preparation" },
    title: { ko: "해외여행 준비물 — 서류·결제·짐을 순서대로", en: "Pre-trip checklist: documents, payment, packing" },
    deck: {
      ko: "여권 유효기간, 전자여행허가, 카드 두 장, 변환 플러그. 출발 4주 전부터 전날까지 순서대로 확인할 수 있게 정리했습니다.",
      en: "Passport validity, e-visas, two cards, a plug adapter — ordered from four weeks out to the night before.",
    },
    publishedAt: "2026-12-08",
    minutes: 6,
    images: [
      "/blog-images/blog-prep-1.jpg",
      "/blog-images/blog-prep-2.jpg",
      "/blog-images/blog-prep-3.jpg",
    ],
    sections: [
      {
        heading: "4주 전: 서류와 입국 조건",
        paragraphs: [
          "여권 유효기간이 6개월 이상 남았는지 확인하세요. 많은 국가가 입국 시 이를 요구하고, 항공사가 탑승 수속에서 확인하기도 합니다.",
          "미국은 ESTA, 호주는 ETA처럼 사전 전자 허가가 필요한 곳이 있습니다. 승인까지 시간이 걸리고 이름 철자가 여권과 다르면 거절될 수 있으니 4주 전에는 신청해 두세요.",
        ],
        list: [
          "여권 유효기간 6개월 이상",
          "전자여행허가·비자 필요 여부 확인",
          "항공·숙소 예약 확인서 PDF 저장",
          "여행자 보험 가입(의료비 보장 범위 확인)",
        ],
      },
      {
        heading: "2주 전: 결제 수단",
        paragraphs: [
          "카드는 두 장 이상 준비하세요. 한 장이 해외에서 막히는 경우가 실제로 있고, 은행 앱에서 해외 사용 정지 상태를 풀어야 하는 경우도 있습니다.",
          "해외 결제 수수료는 카드마다 다릅니다. 보통 결제액의 1~2% 수준이 붙고, ATM 인출은 별도 수수료가 있습니다. 소액 현금은 공항보다 시내 환전이나 ATM이 유리한 경우가 많습니다.",
        ],
      },
      {
        heading: "1주 전: 통신과 전원",
        paragraphs: [
          "eSIM은 출발 전에 설치해 두면 도착 즉시 데이터를 쓸 수 있습니다. 다만 기기가 eSIM을 지원하는지 먼저 확인하고, 개통 후에는 환불이 어려우니 사용 기간을 일정에 맞추세요.",
          "플러그 모양은 나라마다 다릅니다. 일본·대만·미국은 A형(110~120V), 영국·싱가포르는 G형, 호주는 I형, 유럽은 C/E/F형입니다. 한국의 C형 플러그가 유럽 C형 콘센트에는 대체로 들어가지만, 접지 구멍이 있는 곳은 어댑터가 필요합니다.",
        ],
        list: [
          "일본·대만·미국: A형 어댑터",
          "싱가포르·영국: G형 어댑터",
          "호주: I형 어댑터",
          "유럽: C/E/F형 어댑터(접지 확인)",
        ],
      },
      {
        heading: "전날: 오프라인 준비",
        paragraphs: [
          "지도와 예약 확인서는 오프라인에서도 열리게 저장하세요. 공항 도착 후 데이터가 안 터지는 상황이 가장 흔한 사고입니다.",
          "짐은 '안에 넣을 것'보다 '빼도 되는 것'을 고르는 편이 가볍습니다. 3박4일 기준으로 상의 3장, 하의 2장, 속옷 4벌이면 충분합니다.",
        ],
      },
      {
        heading: "복사해서 쓰는 준비물 목록",
        paragraphs: [
          "아래 목록은 마크다운 기호 없이 그대로 복사해 메모장에 붙일 수 있게 적었습니다. 출발 전날 한 번, 공항에서 한 번 확인하세요.",
        ],
        list: [
          "여권, 여권 사본, 항공권 예약번호",
          "숙소 예약 확인서(주소 포함)",
          "카드 2장, 소액 현금, 교통카드",
          "eSIM 또는 유심, 보조배터리, 충전 케이블",
          "변환 플러그, 상비약, 마스크",
          "우산 또는 우비, 얇은 긴팔(사원·실내용)",
        ],
      },
    ],
    relatedCountries: ["jp", "us", "au", "sg", "fr"],
    relatedDeals: ["airalo-esim", "booking-stay", "skyscanner-flight"],
  },
  ...posts1212,
  ...posts1213,
  ...posts1214,
  ...postsToast1216,
  ...posts1217,
  ...posts1217b,
  ...posts1218,
  ...posts1219,
  ...posts1219B,
  ...posts1220,
  ...posts1220B,
  ...posts1220C,
  ...posts1221,
  ...posts1221B,
  ...posts1226,
  ...posts1227,
];

export const posts: readonly Post[] = applyPostUpgrade3(applyPostUpgrade2(applyPostUpgrade(BASE_POSTS)));

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
export const postSlugs = posts.map((post) => post.slug);
