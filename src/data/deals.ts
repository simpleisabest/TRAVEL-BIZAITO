import type { CountryCode } from "@/data/countries";
import type { Localized } from "@/i18n";
import { dealUrl } from "@/lib/affiliate";

export type DealCategory =
  | "flight"
  | "stay"
  | "activity"
  | "esim"
  | "car"
  | "transfer"
  | "luggage"
  | "compensation";

export type Deal = {
  id: string;
  partner: Localized;
  category: DealCategory;
  /** 제휴처의 공식 페이지. 추적 파라미터는 제휴 승인 후 붙인다. */
  url: string;
  title: Localized;
  benefit: Localized;
  terms: Localized;
  /** 제휴처가 실제 발급한 코드만 넣는다. 지금은 전부 비어 있다(지어내지 않는다). */
  code?: string;
  /** 복사 버튼이 만드는 순수 텍스트의 본문 */
  memo: Localized;
  countries: CountryCode[] | "all";
  verifiedAt: string;
};

const ALL = "all" as const;

export const deals: readonly Deal[] = [
  {
    id: "booking-stay",
    partner: { ko: "부킹닷컴", en: "Booking.com" },
    category: "stay",
    url: "https://www.booking.com/",
    title: { ko: "전 세계 숙소 — 무료 취소 조건으로 검색", en: "Stays worldwide — filter for free cancellation" },
    benefit: {
      ko: "무료 취소·선불 없는 숙소를 조건으로 걸러 볼 수 있습니다. 결제 시점과 취소 규정은 숙소마다 다릅니다.",
      en: "Filter for free cancellation and no prepayment; payment timing and cancellation rules differ by property.",
    },
    terms: {
      ko: "표시 요금은 세금·수수료 포함 여부가 숙소마다 다릅니다. 예약 확정 화면의 총액을 확인하세요.",
      en: "Whether taxes and fees are included varies by property — check the total on the final screen.",
    },
    memo: {
      ko: "숙소 예약 메모\n· 무료 취소 마감 시각 확인\n· 도시세·리조트피 별도 여부 확인\n· 체크인 시간과 조식 포함 여부 확인\n· 예약자 이름을 여권과 동일하게",
      en: "Stay booking memo\n- Note the free-cancellation deadline\n- Check city tax or resort fee\n- Confirm check-in time and breakfast\n- Match the guest name to the passport",
    },
    countries: ALL,
    verifiedAt: "2026-12-08",
  },
  {
    id: "agoda-stay",
    partner: { ko: "아고다", en: "Agoda" },
    category: "stay",
    url: "https://www.agoda.com/",
    title: { ko: "아시아 숙소 비교 — 같은 호텔 다른 조건", en: "Asian stays — same hotel, different terms" },
    benefit: {
      ko: "아시아 지역 숙소를 조건별로 비교할 수 있습니다. 조식·취소 규정에 따라 가격이 갈립니다.",
      en: "Compare Asian properties by terms; breakfast and cancellation rules change the price.",
    },
    terms: {
      ko: "회원 등급·결제 수단에 따라 표시가가 달라질 수 있습니다.",
      en: "Displayed prices can differ by membership tier and payment method.",
    },
    memo: {
      ko: "숙소 비교 메모\n· 같은 호텔 3개 조건 가격 비교\n· 조식 포함 여부\n· 공항 이동 시간\n· 후기 수와 최근 작성일 확인",
      en: "Stay comparison memo\n- Compare three rate plans for the same hotel\n- Breakfast included?\n- Airport transfer time\n- Review count and how recent they are",
    },
    countries: ALL,
    verifiedAt: "2026-12-08",
  },
  {
    id: "aviasales-flight",
    partner: { ko: "아비아세일즈", en: "Aviasales" },
    category: "flight",
    url: "https://www.aviasales.com/",
    title: { ko: "항공권 검색 — 출발·도착만 넣고 최저가 비교", en: "Flight search — enter two airports, compare the lowest fares" },
    benefit: {
      ko: "세계 100여 개 항공사·여행사 요금을 한 번에 비교합니다. 날짜를 하루 앞뒤로 움직여 보면 같은 노선의 최저가가 달라지는 것을 볼 수 있습니다.",
      en: "Compare fares from 100+ airlines and agencies at once; shifting the date by a day often changes the lowest fare on the same route.",
    },
    terms: {
      ko: "표시가에는 위탁 수하물·좌석 지정이 빠져 있는 경우가 많습니다. 결제 화면의 총액과 환승 시간을 확인하세요.",
      en: "Displayed fares often exclude checked baggage and seat selection — check the total and the transit time at checkout.",
    },
    memo: {
      ko: "항공권 검색 메모\n· 출발·도착 공항 코드 확인(같은 도시 여러 공항)\n· 위탁 수하물 포함 여부\n· 환승 시간 90분 이상인지\n· 변경·취소 수수료",
      en: "Flight search memo\n- Confirm airport codes (cities have several)\n- Checked baggage included?\n- Transit at least 90 minutes?\n- Change and cancellation fees",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "hotellook-stay",
    partner: { ko: "호텔룩", en: "Hotellook" },
    category: "stay",
    url: "https://search.hotellook.com/",
    title: { ko: "숙소 최저가 비교 — 같은 호텔을 여러 예약처에서", en: "Compare stay prices — the same hotel across booking sites" },
    benefit: {
      ko: "한 호텔을 여러 예약 사이트의 가격으로 나란히 보여 줍니다. 조식·무료 취소 조건이 같은 방인지 확인하고 고르세요.",
      en: "Shows one hotel's price across several booking sites side by side; check that breakfast and cancellation terms match before choosing.",
    },
    terms: {
      ko: "싼 가격은 환불 불가·선결제 조건인 경우가 많습니다. 취소 규정과 도시세 별도 여부를 확인하세요.",
      en: "The cheapest rates are often non-refundable and prepaid — check the cancellation rules and whether city tax is extra.",
    },
    memo: {
      ko: "숙소 최저가 메모\n· 같은 방·같은 조건인지 확인\n· 무료 취소 마감 시각\n· 조식 포함 여부\n· 도시세·리조트피 별도 여부",
      en: "Stay price memo\n- Same room and same terms?\n- Free-cancellation deadline\n- Breakfast included?\n- City tax or resort fee extra?",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "skyscanner-flight",
    partner: { ko: "스카이스캐너", en: "Skyscanner" },
    category: "flight",
    url: "https://www.skyscanner.co.kr/",
    title: { ko: "항공권 월별 최저가 비교", en: "Flight prices by month" },
    benefit: {
      ko: "날짜를 고정하지 않고 한 달 전체 최저가를 훑어볼 수 있습니다.",
      en: "Scan a whole month of fares before fixing dates.",
    },
    terms: {
      ko: "표시가에는 수하물·좌석 지정이 빠져 있는 경우가 많습니다. 결제 직전 총액을 확인하세요.",
      en: "Displayed fares often exclude baggage and seat selection; check the total before paying.",
    },
    memo: {
      ko: "항공권 비교 메모\n· 위탁 수하물 포함 여부\n· 환승 시간 90분 이상인지\n· 출발·도착 공항 이름(같은 도시 다른 공항 주의)\n· 변경·취소 수수료",
      en: "Flight comparison memo\n- Checked baggage included?\n- Transit at least 90 minutes?\n- Exact airport names (cities have several)\n- Change and cancellation fees",
    },
    countries: ALL,
    verifiedAt: "2026-12-08",
  },
  {
    id: "myrealtrip-flight",
    partner: { ko: "마이리얼트립", en: "MyRealTrip" },
    category: "flight",
    url: "https://www.myrealtrip.com/",
    title: { ko: "국내 여행사 발권 항공 + 투어 묶음", en: "Flights and tours from a Korean operator" },
    benefit: {
      ko: "국내 여행사 상품이라 문의·취소를 한국어로 처리할 수 있습니다.",
      en: "Korean-language support for changes and cancellations.",
    },
    terms: {
      ko: "상품별 취소 규정이 다릅니다. 결제 전 상품 설명의 취소 규정을 확인하세요.",
      en: "Cancellation rules vary by product; read them before paying.",
    },
    memo: {
      ko: "항공+투어 메모\n· 항공 발권일과 취소 규정\n· 투어 포함 범위(입장료·식사)\n· 집합 장소와 시간\n· 한국어 가이드 여부",
      en: "Flight + tour memo\n- Ticketing date and cancellation rules\n- What the tour includes (entries, meals)\n- Meeting point and time\n- Korean-speaking guide?",
    },
    countries: ALL,
    verifiedAt: "2026-12-08",
  },
  {
    id: "myrealtrip-stay",
    partner: { ko: "마이리얼트립", en: "MyRealTrip" },
    category: "stay",
    url: "https://www.myrealtrip.com/",
    title: { ko: "국내 숙소·액티비티 예약", en: "Korean stays and activities" },
    benefit: {
      ko: "국내 호텔·리조트와 체험 상품을 한 화면에서 찾을 수 있습니다.",
      en: "Domestic hotels, resorts and experiences in one place.",
    },
    terms: {
      ko: "성수기 최소 숙박일 조건이 붙는 상품이 있습니다.",
      en: "Some peak-season rates require a minimum stay.",
    },
    memo: {
      ko: "국내 숙소 메모\n· 최소 숙박일 조건\n· 주차 가능 여부\n· 조식 시간\n· 반려동물 동반 가능 여부",
      en: "Domestic stay memo\n- Minimum-stay rules\n- Parking available?\n- Breakfast hours\n- Pet-friendly?",
    },
    countries: ["kr"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "myrealtrip-activity",
    partner: { ko: "마이리얼트립", en: "MyRealTrip" },
    category: "activity",
    url: "https://www.myrealtrip.com/",
    title: { ko: "현지 투어·입장권", en: "Local tours and tickets" },
    benefit: {
      ko: "한국어로 예약하고, 일정 변경을 한국어로 문의할 수 있는 상품이 많습니다.",
      en: "Many products can be booked and changed in Korean.",
    },
    terms: {
      ko: "일부 투어는 최소 인원이 차지 않거나 날씨가 나쁘면 취소됩니다.",
      en: "Some tours cancel when minimum numbers or weather fail.",
    },
    memo: {
      ko: "투어 예약 메모\n· 최소 인원·우천 취소 규정\n· 픽업 장소\n· 준비물(복장·신발)\n· 한국어 진행 여부",
      en: "Tour memo\n- Minimum numbers and rain policy\n- Pickup point\n- What to bring\n- Korean-language guiding?",
    },
    countries: ALL,
    verifiedAt: "2026-12-08",
  },
  {
    id: "yanolja-domestic",
    partner: { ko: "야놀자", en: "Yanolja" },
    category: "stay",
    url: "https://www.yanolja.com/",
    title: { ko: "국내 숙소·레저 당일 특가", en: "Same-day domestic stays and leisure" },
    benefit: {
      ko: "국내 호텔·펜션·레저를 날짜별로 비교할 수 있습니다.",
      en: "Compare domestic hotels, pensions and leisure by date.",
    },
    terms: {
      ko: "당일 특가는 취소·환불이 제한될 수 있습니다.",
      en: "Same-day rates may be non-refundable.",
    },
    memo: {
      ko: "국내 숙소 메모\n· 취소 가능 시각\n· 금액에 조식 포함 여부\n· 주차비 별도 여부",
      en: "Domestic stay memo\n- Cancellation cut-off\n- Breakfast included?\n- Parking charged separately?",
    },
    countries: ["kr"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "goodchoice-domestic",
    partner: { ko: "여기어때", en: "Goodchoice" },
    category: "stay",
    url: "https://www.goodchoice.kr/",
    title: { ko: "국내 펜션·캠핑·호텔", en: "Pensions, camping and hotels in Korea" },
    benefit: {
      ko: "캠핑·글램핑 숙소까지 한 번에 볼 수 있습니다.",
      en: "Camping and glamping stays alongside hotels.",
    },
    terms: {
      ko: "캠핑장은 입실·퇴실 시간이 일반 숙소와 다릅니다.",
      en: "Campsite check-in and check-out times differ from hotels.",
    },
    memo: {
      ko: "캠핑 숙소 메모\n· 입실·퇴실 시간\n· 전기·화장실·샤워 시설\n· 취사 가능 여부\n· 장작·숯 반입 규정",
      en: "Camping stay memo\n- Check-in and check-out times\n- Power, toilets, showers\n- Cooking allowed?\n- Firewood and charcoal rules",
    },
    countries: ["kr"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-japan",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "일본 교통패스·입장권", en: "Japan passes and attraction tickets" },
    benefit: {
      ko: "교통패스·입장권을 미리 사서 현장 줄을 줄일 수 있습니다.",
      en: "Buy passes and tickets ahead to skip ticket queues.",
    },
    terms: {
      ko: "패스는 사용 개시일 기준으로 계산됩니다. 수령 방식(모바일·교환권)을 확인하세요.",
      en: "Passes count from first use; check whether delivery is mobile or a voucher exchange.",
    },
    memo: {
      ko: "일본 패스 메모\n· 사용 개시일\n· 모바일 바우처인지 교환권인지\n· 교환 장소 운영시간\n· 환불 가능 여부",
      en: "Japan pass memo\n- First-use date\n- Mobile voucher or exchange coupon?\n- Exchange counter hours\n- Refundable?",
    },
    countries: ["jp"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-vietnam",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "베트남 크루즈·투어", en: "Vietnam cruises and tours" },
    benefit: {
      ko: "하롱베이 크루즈·호이안 투어를 미리 예약할 수 있습니다.",
      en: "Book Ha Long cruises and Hoi An tours ahead.",
    },
    terms: {
      ko: "크루즈는 기상으로 일정이 바뀔 수 있습니다.",
      en: "Cruise itineraries can change with weather.",
    },
    memo: {
      ko: "베트남 투어 메모\n· 픽업 지역(하노이 구시가 여부)\n· 크루즈 선실 등급\n· 식사 포함 횟수\n· 우천 시 대체 일정",
      en: "Vietnam tour memo\n- Pickup area (Hanoi old quarter?)\n- Cabin class\n- Meals included\n- Rain alternative",
    },
    countries: ["vn"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-thailand",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "태국 사원·섬 투어", en: "Thailand temple and island tours" },
    benefit: {
      ko: "왕궁·사원 투어와 섬 스노클링을 함께 예약할 수 있습니다.",
      en: "Temple tours and island snorkelling in one booking.",
    },
    terms: {
      ko: "사원 투어는 복장 규정이 있습니다(어깨·무릎).",
      en: "Temple tours enforce dress rules (shoulders and knees).",
    },
    memo: {
      ko: "태국 투어 메모\n· 복장 규정\n· 방콕 시내 픽업 여부\n· 섬 투어 포함 장비\n· 멀미약 준비",
      en: "Thailand tour memo\n- Dress code\n- Bangkok pickup?\n- Gear included on island tours\n- Motion-sickness pills",
    },
    countries: ["th"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-taiwan",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "대만 교통패스·지역 투어", en: "Taiwan passes and regional tours" },
    benefit: {
      ko: "공항에서 바로 쓸 수 있는 교통패스와 지우펀 투어가 있습니다.",
      en: "Airport-ready transit passes and Jiufen tours.",
    },
    terms: {
      ko: "패스 수령에 여권이 필요한 상품이 있습니다.",
      en: "Some passes require a passport at pickup.",
    },
    memo: {
      ko: "대만 패스 메모\n· 공항 수령처 운영시간\n· 여권 필요 여부\n· 지하철·버스 포함 범위",
      en: "Taiwan pass memo\n- Airport counter hours\n- Passport needed?\n- Metro and bus coverage",
    },
    countries: ["tw"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-singapore",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "싱가포르 입장권 묶음", en: "Singapore attraction bundles" },
    benefit: {
      ko: "가든스바이더베이·센토사 입장권을 묶어 살 수 있습니다.",
      en: "Bundle Gardens by the Bay and Sentosa tickets.",
    },
    terms: {
      ko: "묶음권은 사용 순서·기간 제한이 있을 수 있습니다.",
      en: "Bundles may restrict order of use or validity.",
    },
    memo: {
      ko: "싱가포르 입장권 메모\n· 사용 기간\n· 날짜 지정 필요 여부\n· 모바일 입장 가능 여부",
      en: "Singapore ticket memo\n- Validity window\n- Date-specific?\n- Mobile entry accepted?",
    },
    countries: ["sg"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-usa",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "미국 도시패스·투어", en: "US city passes and tours" },
    benefit: {
      ko: "뉴욕·샌프란시스코 도시패스와 국립공원 투어가 있습니다.",
      en: "City passes for New York and San Francisco, plus national park tours.",
    },
    terms: {
      ko: "국립공원 투어는 시즌에 따라 운행일이 줄어듭니다.",
      en: "National park tours run fewer days off-season.",
    },
    memo: {
      ko: "미국 투어 메모\n· 집결 장소와 시간\n· 팁 포함 여부\n· 국립공원 입장료 포함 여부\n· 취소 마감",
      en: "US tour memo\n- Meeting point and time\n- Gratuity included?\n- Park entry fee included?\n- Cancellation cut-off",
    },
    countries: ["us"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-australia",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "호주 투어·입장권", en: "Australia tours and tickets" },
    benefit: {
      ko: "그레이트오션로드·울루루 투어를 미리 잡을 수 있습니다.",
      en: "Pre-book Great Ocean Road and Uluru tours.",
    },
    terms: {
      ko: "장거리 투어는 새벽 출발이 많습니다.",
      en: "Long-distance tours often leave before dawn.",
    },
    memo: {
      ko: "호주 투어 메모\n· 출발 시간(새벽 여부)\n· 식사 포함 범위\n· 자외선 대비\n· 취소 규정",
      en: "Australia tour memo\n- Departure time (pre-dawn?)\n- Meals included\n- Sun protection\n- Cancellation terms",
    },
    countries: ["au"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "klook-europe",
    partner: { ko: "클룩", en: "Klook" },
    category: "activity",
    url: "https://www.klook.com/ko/",
    title: { ko: "유럽 입장권·패스", en: "Europe tickets and passes" },
    benefit: {
      ko: "박물관 시간 지정권과 교통패스를 함께 살 수 있습니다.",
      en: "Timed museum tickets and transit passes together.",
    },
    terms: {
      ko: "박물관 시간 지정권은 변경이 어렵습니다.",
      en: "Timed museum tickets are hard to change.",
    },
    memo: {
      ko: "유럽 입장권 메모\n· 시간 지정 여부\n· 모바일 입장 가능 여부\n· 휴관일 확인\n· 무료 개방일과 겹치지 않는지",
      en: "Europe ticket memo\n- Timed entry?\n- Mobile entry?\n- Closing days\n- Avoid overlapping free-entry days",
    },
    countries: ["fr", "it", "es"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "airalo-esim",
    partner: { ko: "에어알로", en: "Airalo" },
    category: "esim",
    url: "https://www.airalo.com/",
    title: { ko: "도착 즉시 쓰는 eSIM", en: "eSIM that works on landing" },
    benefit: {
      ko: "출발 전에 설치해 두면 도착하자마자 데이터를 쓸 수 있습니다.",
      en: "Install before you fly and have data the moment you land.",
    },
    terms: {
      ko: "기기 eSIM 지원 여부를 먼저 확인하세요. 개통 후 환불이 제한됩니다.",
      en: "Confirm your phone supports eSIM; refunds are limited after activation.",
    },
    memo: {
      ko: "eSIM 메모\n· 기기 eSIM 지원 확인\n· 사용 기간과 데이터 양\n· 설치 시점(출발 전)\n· 현지 번호 필요 여부",
      en: "eSIM memo\n- Phone supports eSIM?\n- Validity and data amount\n- Install before departure\n- Do you need a local number?",
    },
    countries: ALL,
    verifiedAt: "2026-12-08",
  },
  {
    id: "hertz-car",
    partner: { ko: "헤르츠", en: "Hertz" },
    category: "car",
    url: "https://www.hertz.com/",
    title: { ko: "렌터카 — 공항 픽업", en: "Rental cars — airport pickup" },
    benefit: {
      ko: "공항 픽업 렌터카를 미리 예약할 수 있습니다.",
      en: "Reserve an airport pickup in advance.",
    },
    terms: {
      ko: "운전면허 종류와 국제면허 필요 여부는 국가마다 다릅니다.",
      en: "Licence requirements and IDP rules differ by country.",
    },
    memo: {
      ko: "렌터카 메모\n· 국제면허 필요 여부\n· 보험 자기부담금\n· 주유 정책(풀투풀 여부)\n· 좌·우측 통행 확인\n· 주차 가능 여부",
      en: "Rental car memo\n- IDP required?\n- Insurance excess\n- Fuel policy\n- Driving side\n- Parking availability",
    },
    countries: ["us", "au"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "rail-europe",
    partner: { ko: "레일유럽", en: "Rail Europe" },
    category: "car",
    url: "https://www.raileurope.com/",
    title: { ko: "유럽 철도 패스·좌석 예약", en: "European rail passes and seats" },
    benefit: {
      ko: "패스와 좌석 예약을 한 곳에서 처리할 수 있습니다.",
      en: "Passes and seat reservations in one place.",
    },
    terms: {
      ko: "패스가 있어도 좌석 예약이 따로 필요한 구간이 있습니다.",
      en: "Some routes need a seat reservation even with a pass.",
    },
    memo: {
      ko: "유럽 철도 메모\n· 좌석 예약 필수 구간 확인\n· 역 도착 권장 시간(20분 전)\n· 패스 유효기간\n· 환불 규정",
      en: "Europe rail memo\n- Routes requiring seat reservations\n- Arrive 20 minutes early\n- Pass validity\n- Refund rules",
    },
    countries: ["fr", "it", "es"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "rail-korail",
    partner: { ko: "코레일", en: "Korail" },
    category: "car",
    url: "https://www.letskorail.com/",
    title: { ko: "KTX·무궁화 예매", en: "KTX and regional trains" },
    benefit: {
      ko: "명절·연휴에는 오픈과 동시에 매진되는 구간이 있습니다. 미리 확인하세요.",
      en: "Holiday seats sell out at release; check early.",
    },
    terms: {
      ko: "출발 1시간 전까지 예매 취소 수수료가 낮습니다.",
      en: "Cancellation fees are lowest until an hour before departure.",
    },
    memo: {
      ko: "KTX 메모\n· 출발역(서울역·용산역 구분)\n· 명절 예매 오픈 시간\n· 자유석·지정석 여부\n· 짐 보관함",
      en: "KTX memo\n- Departure station (Seoul vs Yongsan)\n- Holiday booking release time\n- Reserved or standing\n- Luggage lockers",
    },
    countries: ["kr"],
    verifiedAt: "2026-12-08",
  },
  {
    id: "tripcom-stay",
    partner: { ko: "트립닷컴", en: "Trip.com" },
    category: "stay",
    url: "https://kr.trip.com/",
    title: { ko: "숙소·항공·기차를 한 화면에서 — 한국어 화면, 원화 표시", en: "Stays, flights and trains in one place — Korean pages, prices in KRW" },
    benefit: {
      ko: "170만 개가 넘는 숙박 옵션과 600개 이상 항공사의 항공권을 같은 곳에서 비교합니다. 한국어 화면에 원화로 표시돼 결제 전에 총액을 가늠하기 쉽습니다.",
      en: "Compare 1.7M+ properties and 600+ airlines in one place, with Korean pages and prices shown in KRW so the total is easy to read before paying.",
    },
    terms: {
      ko: "세금·수수료 포함 여부는 상품마다 다릅니다. 결제 화면의 총액과 무료 취소 마감 시각을 확인하세요.",
      en: "Tax and fee inclusion differs by product — check the total and the free-cancellation deadline on the payment screen.",
    },
    memo: {
      ko: "트립닷컴 메모\n· 호텔 이름보다 체크인 날짜와 인원 먼저\n· 조식 포함 여부\n· 무료 취소 마감 시각\n· 공항에서 숙소까지 이동 시간",
      en: "Trip.com memo\n- Dates and guests before hotel names\n- Breakfast included or not\n- Free-cancellation deadline\n- Travel time from the airport",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "getyourguide-activity",
    partner: { ko: "겟유어가이드", en: "GetYourGuide" },
    category: "activity",
    url: "https://www.getyourguide.com/ko-kr/",
    title: { ko: "유럽·미주 현지 투어와 입장권 — 시작 시간이 분명한 상품", en: "Local tours and tickets in Europe and the Americas — clear start times" },
    benefit: {
      ko: "6만 8천 개가 넘는 투어·액티비티를 도시별로 찾습니다. 만나는 장소와 시작 시간이 상품 페이지에 적혀 있어 일정에 넣기 쉽습니다.",
      en: "Find 68,000+ tours and activities by city, with the meeting point and start time written on each product page.",
    },
    terms: {
      ko: "무료 취소와 나중 결제는 상품마다 조건이 다릅니다. 예약 화면의 취소 규정을 확인하세요.",
      en: "Free cancellation and pay-later depend on the product — check the cancellation terms at checkout.",
    },
    memo: {
      ko: "겟유어가이드 메모\n· 만나는 장소와 시작 시간\n· 한국어 가이드 여부\n· 무료 취소 마감 시각\n· 우천 시 진행 여부",
      en: "GetYourGuide memo\n- Meeting point and start time\n- Korean-speaking guide or not\n- Free-cancellation deadline\n- Rain policy",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "yesim-esim",
    partner: { ko: "예심", en: "Yesim" },
    category: "esim",
    url: "https://yesim.app/",
    title: { ko: "150개국 eSIM — 지역·글로벌 요금제를 필요한 만큼", en: "eSIM for 150+ countries — regional and global plans" },
    benefit: {
      ko: "스위스 기반 eSIM 사업자로, 150개국 이상에서 선불 요금제를 판매합니다. 나라별·지역별·글로벌 요금제 중에서 일정에 맞춰 고를 수 있습니다.",
      en: "A Switzerland-based eSIM provider selling prepaid plans in 150+ countries, with country, regional and global options to match the trip.",
    },
    terms: {
      ko: "쓰는 휴대폰이 eSIM을 지원하는지 먼저 확인하세요. 설치 후 환불은 사용 여부에 따라 달라집니다.",
      en: "Check that your phone supports eSIM first; refunds after installation depend on whether the plan was used.",
    },
    memo: {
      ko: "eSIM 메모\n· 내 폰이 eSIM 지원 기종인지\n· 출국 전 집 와이파이에서 설치\n· 데이터 전용인지 번호 포함인지\n· 남은 데이터 이월 여부",
      en: "eSIM memo\n- Does my phone support eSIM\n- Install at home before flying\n- Data-only or with a number\n- Does unused data roll over",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "saily-esim",
    partner: { ko: "세일리", en: "Saily" },
    category: "esim",
    url: "https://saily.com/",
    title: { ko: "200개국 데이터 전용 eSIM — QR로 설치, 원래 유심은 그대로", en: "Data-only eSIM for 200+ countries — install by QR, keep your own SIM" },
    benefit: {
      ko: "노드시큐리티(NordVPN 제작사)가 만든 데이터 전용 eSIM입니다. QR 코드나 앱으로 설치하고, 원래 유심은 전화·문자용으로 그대로 둡니다.",
      en: "A data-only eSIM from Nord Security (the makers of NordVPN). Install by QR code or in the app and keep your own SIM for calls and texts.",
    },
    terms: {
      ko: "데이터 전용이라 전화번호는 생기지 않습니다. 기기 지원 여부와 요금제 기간을 결제 전에 확인하세요.",
      en: "Data-only, so there is no phone number. Check device support and plan length before paying.",
    },
    memo: {
      ko: "Saily 메모\n· 데이터 전용(번호 없음)\n· 설치 QR 캡처 보관\n· 요금제 기간과 데이터량\n· 도착 공항에서 자동 연결되는지",
      en: "Saily memo\n- Data-only (no number)\n- Save the install QR\n- Plan length and data amount\n- Auto-connect on landing",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "kiwi-flight",
    partner: { ko: "키위닷컴", en: "Kiwi.com" },
    category: "flight",
    url: "https://www.kiwi.com/",
    title: { ko: "여러 항공사를 조합한 최저가 항공권 검색", en: "Flight search that combines separate airlines" },
    benefit: {
      ko: "직항이 없거나 비싼 구간을 다른 항공사 조합으로 찾아 줍니다. 환승 시간과 위탁 수하물이 한 번에 결제되는지 확인하세요.",
      en: "Finds routes by combining separate airlines when nonstop is missing or expensive. Check the connection time and whether checked bags are in the same booking.",
    },
    terms: {
      ko: "조합 항공권은 한 구간이 지연되면 다음 구간 보호가 항공사 규정에 따라 다릅니다. 환승 최소 시간과 셀프 체크인 여부를 확인하세요.",
      en: "On self-transfer itineraries, protection when a leg is delayed depends on the airline rules. Check the minimum connection time and self check-in.",
    },
    memo: {
      ko: "키위 항공권 메모\n· 환승이 셀프인지 한 번에 결제인지\n· 환승 공항에서 터미널 이동 시간\n· 위탁 수하물 포함 여부\n· 지연 시 다음 구간 보호 규정",
      en: "Kiwi flight memo\n- Self-transfer or single ticket\n- Terminal transfer time at the stop\n- Checked bags included\n- Protection if a leg is delayed",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "welcomepickups-transfer",
    partner: { ko: "웰컴 픽업스", en: "Welcome Pickups" },
    category: "transfer",
    url: "https://www.welcomepickups.com/",
    title: { ko: "공항 도착, 기사가 이름표를 들고 기다리는 픽업", en: "Airport pickup with a driver holding your name" },
    benefit: {
      ko: "도착 터미널에서 기사가 이름을 들고 기다리고 숙소까지 바로 갑니다. 요금을 미리 결제하고 현지 통화를 준비하지 않아도 됩니다.",
      en: "A driver waits at arrivals with your name and takes you straight to the stay. The fare is paid ahead, so no local cash is needed.",
    },
    terms: {
      ko: "도시별 운영 여부가 다르니 예약 화면에서 도시를 먼저 확인하세요. 항공편 지연 시 대기 조건도 함께 확인하세요.",
      en: "City coverage differs, so check your city on the booking screen, along with the waiting rule if the flight is delayed.",
    },
    memo: {
      ko: "공항 픽업 메모\n· 도착 터미널과 항공편 번호\n· 짐 개수와 크기\n· 만남 장소 안내문 캡처\n· 기사 이름과 연락처 저장",
      en: "Airport pickup memo\n- Arrival terminal and flight number\n- Number and size of bags\n- Save the meeting point note\n- Driver name and phone",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "kiwitaxi-transfer",
    partner: { ko: "키위택시", en: "Kiwitaxi" },
    category: "transfer",
    url: "https://www.kiwitaxi.com/",
    title: { ko: "공항과 숙소 사이 고정 요금 공항 택시", en: "Fixed-price airport transfers" },
    benefit: {
      ko: "도착 공항과 숙소 주소를 넣으면 차종별 고정 요금 견적이 나옵니다. 밤 도착이나 새벽 출발처럼 택시를 잡기 어려운 시간에 씁니다.",
      en: "Enter the airport and the stay address to get fixed prices by car class. Useful for late arrivals and dawn departures when hailing a taxi is hard.",
    },
    terms: {
      ko: "요금은 차종·거리·대기 시간에 따라 다릅니다. 결제 통화와 취소 마감 시각은 예약 화면에서 확인하세요.",
      en: "Prices depend on car class, distance and waiting time. Check the currency and cancellation deadline on the booking screen.",
    },
    memo: {
      ko: "공항 택시 메모\n· 도착 시각과 항공편 번호\n· 짐이 많으면 큰 차종\n· 취소 마감 시각\n· 기사 연락 방법",
      en: "Airport taxi memo\n- Arrival time and flight number\n- Larger car class for big bags\n- Cancellation deadline\n- How to reach the driver",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "gettransfer-car",
    partner: { ko: "겟트랜스퍼", en: "GetTransfer" },
    category: "transfer",
    url: "https://gettransfer.com/",
    title: { ko: "기사들이 가격을 제시하는 공항·도시 간 이동", en: "Airport and intercity rides where drivers bid" },
    benefit: {
      ko: "구간과 시간을 올리면 현지 기사들이 가격을 제시하고, 마음에 드는 제안을 고릅니다. 장거리 이동이나 여러 명이 함께 탈 때 비교가 됩니다.",
      en: "Post the route and time, then local drivers make offers and you pick one. Useful for longer rides and groups.",
    },
    terms: {
      ko: "표시 요금에 통행료·대기료가 포함되는지 제안마다 다릅니다. 결제 전에 포함 항목을 확인하세요.",
      en: "Whether tolls and waiting time are included differs by offer. Check what is included before paying.",
    },
    memo: {
      ko: "기사 제안 비교 메모\n· 포함 항목(통행료·대기료)\n· 차종과 좌석 수\n· 짐 실을 공간\n· 도착 시간 약속 지키는지 후기 확인",
      en: "Driver offer memo\n- Inclusions such as tolls and waiting\n- Car class and seats\n- Luggage space\n- Reviews for on-time pickup",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "intuitravel-activities",
    partner: { ko: "인튜이 트래블", en: "Intui.travel" },
    category: "transfer",
    url: "https://intui.travel/",
    title: { ko: "호텔과 공항 사이 이동, 투어까지 한 화면", en: "Hotel and airport transfers plus day tours" },
    benefit: {
      ko: "공항·호텔·항구 사이 이동과 짧은 투어를 같은 화면에서 찾습니다. 여러 나라를 도는 일정에서 구간별로 비교하기 좋습니다.",
      en: "Find transfers between airports, hotels and ports along with short tours in one place, handy for multi-country routes.",
    },
    terms: {
      ko: "도시마다 제공하는 구간이 다릅니다. 예약 전에 만남 장소와 취소 규정을 확인하세요.",
      en: "Available routes differ by city. Check the meeting point and cancellation terms before booking.",
    },
    memo: {
      ko: "이동 예약 메모\n· 호텔 정확한 주소\n· 도착 터미널 번호\n· 짐 개수\n· 취소 마감 시각",
      en: "Transfer memo\n- Exact hotel address\n- Arrival terminal number\n- Number of bags\n- Cancellation deadline",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "localrent-car",
    partner: { ko: "로컬렌트", en: "Localrent" },
    category: "car",
    url: "https://localrent.com/",
    title: { ko: "현지 렌터카 업체끼리 조건 비교", en: "Compare local rental companies" },
    benefit: {
      ko: "대형 브랜드보다 저렴한 현지 렌터카 업체를 비교합니다. 공항 밖 픽업 지점이 많은 대신 보증금과 보험 조건을 잘 봐야 합니다.",
      en: "Compares local rental firms that often undercut the big brands. Pickup is frequently off-airport, so read the deposit and insurance terms.",
    },
    terms: {
      ko: "보증금 한도와 면책 보험 포함 여부가 업체마다 다릅니다. 국제 운전면허증 필요 여부도 함께 확인하세요.",
      en: "Deposit holds and insurance coverage differ by company. Check whether an international driving permit is required.",
    },
    memo: {
      ko: "렌터카 메모\n· 보증금 한도와 결제 방식\n· 면책 보험 포함 여부\n· 픽업 지점이 공항 안인지 밖인지\n· 반납 시 주유 조건",
      en: "Rental car memo\n- Deposit amount and payment method\n- Insurance included\n- Airport or off-airport pickup\n- Fuel policy on return",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "economybookings-car",
    partner: { ko: "이코노미부킹스", en: "EconomyBookings" },
    category: "car",
    url: "https://www.economybookings.com/",
    title: { ko: "렌터카 여러 업체 가격과 보험 조건 비교", en: "Rental cars compared by price and insurance" },
    benefit: {
      ko: "한 화면에서 여러 렌터카 업체의 가격과 보험 조건을 나란히 봅니다. 무료 취소가 되는 상품을 골라 두고 일정이 바뀌면 정리하기 좋습니다.",
      en: "See several rental companies side by side by price and insurance, and hold a free-cancellation rate in case the plan shifts.",
    },
    terms: {
      ko: "최저가 상품은 보험 미포함이 많습니다. 현장 결제 금액과 자기부담금을 결제 전에 확인하세요.",
      en: "The cheapest rates often exclude insurance. Check the amount payable at the counter and the excess before paying.",
    },
    memo: {
      ko: "렌터카 비교 메모\n· 보험 포함 최종 가격\n· 무료 취소 마감\n· 운전자 나이 조건\n· 반납 지점 영업 시간",
      en: "Car comparison memo\n- Final price with insurance\n- Free-cancellation deadline\n- Driver age rules\n- Return desk opening hours",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "qeeq-car",
    partner: { ko: "큐이크", en: "QEEQ" },
    category: "car",
    url: "https://www.qeeq.com/",
    title: { ko: "렌터카 가격 비교와 무료 취소 조건", en: "Rental car comparison with free cancellation" },
    benefit: {
      ko: "주요 렌터카 브랜드의 요금을 같은 조건으로 비교합니다. 같은 차종이라도 인수 지점에 따라 요금이 갈리는 것을 볼 수 있습니다.",
      en: "Compares major rental brands on the same dates. The same car class often costs different amounts by pickup location.",
    },
    terms: {
      ko: "표시 요금은 세금 포함 여부가 상품마다 다릅니다. 운전자 추가 요금과 보험 조건을 함께 확인하세요.",
      en: "Whether taxes are included differs by rate. Check the additional driver fee and insurance terms too.",
    },
    memo: {
      ko: "렌터카 메모\n· 공항 인수와 시내 인수 요금 차이\n· 추가 운전자 요금\n· 주유 정책\n· 반납 후 보증금 해제 기간",
      en: "Rental memo\n- Airport versus city pickup price\n- Additional driver fee\n- Fuel policy\n- Deposit release time after return",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "airhelp-compensation",
    partner: { ko: "에어헬프", en: "AirHelp" },
    category: "compensation",
    url: "https://www.airhelp.com/",
    title: { ko: "항공편 지연·결항 보상금 청구 대행", en: "Claim compensation for delayed or cancelled flights" },
    benefit: {
      ko: "항공편 번호와 날짜를 넣으면 보상 대상인지 확인해 줍니다. EU 규정처럼 일정 금액이 정해진 보상을 대신 청구합니다.",
      en: "Enter the flight number and date to see whether compensation applies, then let them claim the fixed amount set by rules such as EU regulation.",
    },
    terms: {
      ko: "보상 여부는 지연 원인과 노선에 따라 갈립니다. 보상받을 때만 수수료를 내는 구조이며 비율은 신청 화면에서 확인하세요.",
      en: "Eligibility depends on the cause of the delay and the route. The fee is charged only on success, with the rate shown on the claim screen.",
    },
    memo: {
      ko: "보상 청구 메모\n· 항공편 번호와 날짜\n· 실제 도착 시각 기록\n· 탑승권과 예약 확인서\n· 항공사에 이미 청구했는지",
      en: "Claim memo\n- Flight number and date\n- Actual arrival time\n- Boarding pass and booking confirmation\n- Whether the airline was already asked",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "compensair-compensation",
    partner: { ko: "컴펜세어", en: "Compensair" },
    category: "compensation",
    url: "https://www.compensair.com/",
    title: { ko: "지연·결항·탑승 거절 보상 확인", en: "Check compensation for delays, cancellations and denied boarding" },
    benefit: {
      ko: "항공편 정보를 넣어 보상 대상 여부를 먼저 확인하고, 해당되면 청구를 맡깁니다. 여러 항공사 사건을 한곳에서 진행합니다.",
      en: "Check eligibility from your flight details, then hand over the claim if it applies, across several airlines in one place.",
    },
    terms: {
      ko: "성공 보수 방식이며 비율은 사건과 확인 화면에 따라 다릅니다. 이미 항공사에서 받은 금액이 있으면 알려야 합니다.",
      en: "It works on success fees that vary by case and are shown before you confirm. Tell them about any amount already paid by the airline.",
    },
    memo: {
      ko: "보상 확인 메모\n· 출발·도착 공항\n· 지연 시간\n· 결항 통지 시각\n· 대체 항공편 제공 여부",
      en: "Compensation memo\n- Departure and arrival airports\n- Length of delay\n- When the cancellation was notified\n- Whether a replacement flight was offered",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "radicalstorage-luggage",
    partner: { ko: "래디컬 스토리지", en: "Radical Storage" },
    category: "luggage",
    url: "https://radicalstorage.com/",
    title: { ko: "도시 상점·카페에 짐 맡기기", en: "Leave bags at shops and cafes in the city" },
    benefit: {
      ko: "역과 관광지 근처 상점에 시간 단위로 짐을 맡깁니다. 체크인 전 도착이나 체크아웃 후 출발 사이 몇 시간을 가볍게 다닐 수 있습니다.",
      en: "Store bags by the hour at shops near stations and sights, so the gap before check-in or after check-out is spent hands-free.",
    },
    terms: {
      ko: "보관 장소 영업 시간과 짐 크기 제한이 지점마다 다릅니다. 예약 전에 지점 위치와 마감 시각을 확인하세요.",
      en: "Opening hours and bag size limits differ by location. Check the spot and its closing time before booking.",
    },
    memo: {
      ko: "짐 보관 메모\n· 지점 영업 시간과 마감 시각\n· 큰 캐리어 보관 가능 여부\n· 예약 확인 화면 캡처\n· 찾을 때 필요한 예약 번호",
      en: "Luggage storage memo\n- Spot hours and last drop-off\n- Whether large suitcases fit\n- Save the confirmation screen\n- Booking number for pickup",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "tiqets-activities",
    partner: { ko: "티켓츠", en: "Tiqets" },
    category: "activity",
    url: "https://www.tiqets.com/",
    title: { ko: "박물관·미술관 입장권을 휴대폰으로", en: "Museum and attraction tickets on your phone" },
    benefit: {
      ko: "유럽과 미국 도시의 박물관·전망대 입장권을 시간 지정으로 예약하고 휴대폰 QR로 입장합니다. 현장 매표 줄을 피할 때 씁니다.",
      en: "Book timed entry for museums and observation decks in European and US cities, then enter with a QR code on your phone instead of queueing.",
    },
    terms: {
      ko: "입장 시간 지정 상품은 늦으면 입장이 제한될 수 있습니다. 취소 가능 여부는 상품별로 다릅니다.",
      en: "Timed tickets may refuse late entry, and cancellation rules differ by ticket.",
    },
    memo: {
      ko: "입장권 메모\n· 입장 시간 30분 전 도착\n· 휴관일 확인\n· 오디오 가이드 포함 여부\n· QR 화면 밝기 올려 두기",
      en: "Ticket memo\n- Arrive 30 minutes before the slot\n- Check closing days\n- Audio guide included\n- Brightness up for the QR code",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "kkday-activities",
    partner: { ko: "케이케이데이", en: "KKday" },
    category: "activity",
    url: "https://www.kkday.com/",
    title: { ko: "아시아 현지 투어·교통패스·입장권", en: "Asia tours, transport passes and tickets" },
    benefit: {
      ko: "일본·대만·동남아의 현지 투어와 공항철도 패스, 입장권을 한곳에서 예약합니다. 한국어 후기가 붙은 상품을 골라 볼 수 있습니다.",
      en: "Book local tours, airport rail passes and tickets across Japan, Taiwan and Southeast Asia, with Korean-language reviews on many products.",
    },
    terms: {
      ko: "투어마다 모이는 장소와 취소 마감이 다릅니다. 우천 시 진행 여부와 한국어 가이드 여부를 확인하세요.",
      en: "Meeting points and cancellation deadlines differ by tour. Check the rain policy and whether a Korean-speaking guide is included.",
    },
    memo: {
      ko: "현지 투어 메모\n· 모이는 장소와 시간\n· 한국어 가이드 여부\n· 우천 취소 규정\n· 바우처 화면 캡처",
      en: "Local tour memo\n- Meeting point and time\n- Korean-speaking guide\n- Rain cancellation rule\n- Save the voucher screen",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "gocity-passes",
    partner: { ko: "고시티", en: "Go City" },
    category: "activity",
    url: "https://gocity.com/",
    title: { ko: "도시 명소 여러 곳을 한 장으로", en: "One pass for several city attractions" },
    benefit: {
      ko: "뉴욕·런던·파리 같은 도시에서 명소 입장을 묶은 패스를 판매합니다. 하루에 두세 곳 이상 들어갈 계획이면 개별 입장권보다 싸게 나옵니다.",
      en: "Sells passes bundling attraction entry in cities such as New York, London and Paris. Two or three visits a day usually costs less than single tickets.",
    },
    terms: {
      ko: "패스마다 포함 명소와 사용 기간이 다릅니다. 실제로 갈 곳이 포함되어 있는지 먼저 확인하세요.",
      en: "Included attractions and validity differ by pass. Check that the places you really plan to visit are on the list.",
    },
    memo: {
      ko: "도시 패스 메모\n· 갈 명소가 포함됐는지\n· 사용 시작 방식(활성화)\n· 예약이 따로 필요한 명소\n· 하루 동선과 이동 시간",
      en: "City pass memo\n- Are my sights included\n- How the pass activates\n- Sights needing a separate reservation\n- Daily route and travel time",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "wegotrip-tours",
    partner: { ko: "위고트립", en: "WeGoTrip" },
    category: "activity",
    url: "https://wegotrip.com/",
    title: { ko: "현지 가이드 오디오 투어와 셀프 코스", en: "Audio tours and self-guided walks" },
    benefit: {
      ko: "정해진 시간에 모이지 않고 자기 속도로 걷는 오디오 가이드 투어를 삽니다. 가이드 투어를 예약하기 어려운 짧은 일정에 맞습니다.",
      en: "Buy self-paced audio walking tours instead of joining a fixed group, which suits short trips where a guided slot is hard to fit.",
    },
    terms: {
      ko: "앱을 미리 설치하고 오프라인 저장을 해 두어야 합니다. 환불 규정은 상품마다 다릅니다.",
      en: "Install the app and save the tour offline beforehand. Refund rules differ by product.",
    },
    memo: {
      ko: "오디오 투어 메모\n· 앱 설치와 오프라인 저장\n· 이어폰과 보조배터리\n· 코스 시작 지점\n· 중간 화장실과 카페 위치",
      en: "Audio tour memo\n- Install app and save offline\n- Earphones and power bank\n- Where the route starts\n- Toilets and cafes along the way",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "bikesbooking-bike",
    partner: { ko: "바이크부킹", en: "BikesBooking" },
    category: "activity",
    url: "https://bikesbooking.com/",
    title: { ko: "자전거·스쿠터·오토바이 대여 비교", en: "Bicycles, scooters and motorbike rentals" },
    benefit: {
      ko: "도시와 섬에서 자전거·스쿠터·오토바이를 빌리는 곳을 한 화면에서 비교합니다. 대중교통이 드문 지역을 하루 다닐 때 씁니다.",
      en: "Compare rental shops for bicycles, scooters and motorbikes in cities and on islands, useful where public transport is thin.",
    },
    terms: {
      ko: "오토바이는 국제 운전면허와 보험 조건을 확인해야 합니다. 헬멧 제공 여부와 보증금도 함께 보세요.",
      en: "For motorbikes, check the international permit and insurance terms, along with helmet provision and the deposit.",
    },
    memo: {
      ko: "대여 메모\n· 헬멧 제공 여부\n· 보증금과 여권 보관 요구\n· 반납 시간과 장소\n· 자전거 도로와 주차 규정",
      en: "Rental memo\n- Helmets provided\n- Deposit and passport held\n- Return time and place\n- Cycle lanes and parking rules",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "drimsim-esim",
    partner: { ko: "드림심", en: "DrimSIM" },
    category: "esim",
    url: "https://drimsim.com/",
    title: { ko: "여러 나라를 도는 일정에 맞는 데이터 유심", en: "Data SIM for multi-country trips" },
    benefit: {
      ko: "여러 나라를 한 번에 쓰는 데이터 요금제를 파는 유심·eSIM 서비스입니다. 국경을 자주 넘는 유럽 일정에서 나라마다 유심을 바꾸지 않아도 됩니다.",
      en: "A SIM and eSIM service with plans usable across several countries, so a Europe trip crossing borders needs no new SIM each time.",
    },
    terms: {
      ko: "요금제마다 쓸 수 있는 나라와 기간이 정해져 있습니다. eSIM 지원 기기인지 결제 전에 확인하세요.",
      en: "Each plan lists its countries and validity. Confirm your device supports eSIM before paying.",
    },
    memo: {
      ko: "데이터 유심 메모\n· 방문 나라가 요금제에 포함되는지\n· 데이터 소진 후 충전 방법\n· 유심과 eSIM 중 선택\n· 설치 전 원래 유심 백업",
      en: "Data SIM memo\n- Are all my countries covered\n- How to top up after the data runs out\n- Physical SIM or eSIM\n- Back up the original SIM first",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
  {
    id: "gigsky-esim",
    partner: { ko: "기가스카이", en: "GigSky" },
    category: "esim",
    url: "https://www.gigsky.com/",
    title: { ko: "크루즈·기내에서도 쓰는 eSIM 요금제", en: "eSIM plans that also cover cruises and flights" },
    benefit: {
      ko: "육지 데이터에 더해 크루즈 선내와 기내에서 쓰는 요금제를 함께 파는 eSIM 서비스입니다. 배와 비행기에서 인터넷이 필요할 때 확인해 보세요.",
      en: "An eSIM service that sells cruise and in-flight data plans alongside land coverage, for trips where connectivity at sea or in the air matters.",
    },
    terms: {
      ko: "크루즈·기내 요금제는 지원 항공사와 선사가 정해져 있습니다. 탑승 전에 지원 여부를 확인하세요.",
      en: "Cruise and in-flight plans list the supported lines and airlines. Check coverage before boarding.",
    },
    memo: {
      ko: "eSIM 메모\n· 지원 항공사·선사 확인\n· 육지와 선내 요금제 구분\n· 설치 시점\n· 데이터 잔량 확인 방법",
      en: "eSIM memo\n- Supported airlines and cruise lines\n- Land versus onboard plans\n- When to install\n- How to check remaining data",
    },
    countries: ALL,
    verifiedAt: "2026-12-12",
  },
] as const;

export const dealById = (id: string) => deals.find((deal) => deal.id === id);

/**
 * 나라별 제휴 목록.
 * `preferred`(나라별로 큐레이션한 id 목록)를 먼저 놓고, 남는 자리는 전 세계 공통 제휴로 채운다.
 * 큐레이션 id 가 사라지면 그 자리는 공통 제휴가 대신하므로 화면이 비지 않는다.
 */
export function dealsForCountry(code: string, limit = 6, preferred: readonly string[] = []): Deal[] {
  const picked: Deal[] = [];
  for (const id of preferred) {
    const deal = dealById(id);
    if (deal && !picked.some((row) => row.id === deal.id)) picked.push(deal);
  }
  for (const deal of deals) {
    if (picked.length >= limit) break;
    if (picked.some((row) => row.id === deal.id)) continue;
    if (deal.countries === "all" || deal.countries.includes(code as never)) picked.push(deal);
  }
  return picked.slice(0, limit);
}

export const dealCategories: DealCategory[] = [
  "flight",
  "stay",
  "activity",
  "esim",
  "car",
  "transfer",
  "luggage",
  "compensation",
];

/**
 * 복사 버튼이 클립보드에 넣는 문자열.
 * 마크다운 기호 없이, 붙여넣으면 그대로 쓸 수 있는 순수 텍스트.
 */
export function dealCopyText(deal: Deal, locale: "ko" | "en"): string {
  const partner = deal.partner[locale] ?? deal.partner.ko;
  const title = deal.title[locale] ?? deal.title.ko;
  const benefit = deal.benefit[locale] ?? deal.benefit.ko;
  const terms = deal.terms[locale] ?? deal.terms.ko;
  const memo = deal.memo[locale] ?? deal.memo.ko;
  const lines =
    locale === "ko"
      ? [
          `비자이토 트립 · ${partner}`,
          title,
          `혜택: ${benefit}`,
          `조건: ${terms}`,
          deal.code ? `코드: ${deal.code}` : "코드: 제휴처 발급 후 자동 반영",
          `링크: ${dealUrl(deal)}`,
          `확인 시점: ${deal.verifiedAt}`,
          "",
          memo,
        ]
      : [
          `BIZAITO TRIP · ${partner}`,
          title,
          `Offer: ${benefit}`,
          `Terms: ${terms}`,
          deal.code ? `Code: ${deal.code}` : "Code: issued by the partner",
          `Link: ${dealUrl(deal)}`,
          `Checked: ${deal.verifiedAt}`,
          "",
          memo,
        ];
  return lines.join("\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
