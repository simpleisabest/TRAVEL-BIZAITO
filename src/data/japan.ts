import type { Localized } from "@/i18n";

/**
 * 🇯🇵 일본 5종 그물망 도구의 정적 시드(문구·선택지·공식 링크).
 *
 * 원칙: 규정·수치는 임의로 쓰지 않는다.
 *  - 규정은 공식 기관 링크를 함께 단다(출국 전 확인 고지).
 *  - 단가는 `countries.ts` 의 일본 예산 시드(1인 기준)를 그대로 쓰고,
 *    도시별 비교는 배수(추정)임을 화면에 명시한다.
 *  - 실데이터는 `@/lib/japan` 의 스냅샷(수집일 표시)에서 읽는다.
 */

export type JpToolKey = "budget" | "check" | "compare" | "checklist" | "guide";

export const jpTools: {
  key: JpToolKey;
  no: string;
  title: Localized;
  desc: Localized;
  cta: Localized;
}[] = [
  {
    key: "budget",
    no: "01",
    title: { ko: "예산·일정 계산기", en: "Budget & itinerary calculator" },
    desc: {
      ko: "일수·인원·스타일을 고르면 항공·숙소·식비·교통·액티비티를 나눠 계산하고, 날짜별 일정 뼈대까지 만듭니다.",
      en: "Pick days, party and style to split flight, lodging, food, transport and activities — plus a day-by-day outline.",
    },
    cta: { ko: "예산 계산하기", en: "Open calculator" },
  },
  {
    key: "check",
    no: "02",
    title: { ko: "입국·준비물 자가진단", en: "Entry & preparation self-check" },
    desc: {
      ko: "국적·목적·기간·운전·반려동물 여부를 고르면 챙길 절차와 공식 확인 링크를 한 장으로 정리합니다.",
      en: "Answer nationality, purpose, length, driving and pets to get the steps you need, with official links.",
    },
    cta: { ko: "자가진단 시작", en: "Start the check" },
  },
  {
    key: "compare",
    no: "03",
    title: { ko: "도시 비교기", en: "City comparer" },
    desc: {
      ko: "도쿄·오사카·교토를 나란히 놓고 예상 경비, 위키데이터 관광 항목 수, 날씨와 계절을 비교합니다.",
      en: "Put Tokyo, Osaka and Kyoto side by side: estimated cost, Wikidata attraction count, weather and season.",
    },
    cta: { ko: "도시 비교하기", en: "Compare cities" },
  },
  {
    key: "checklist",
    no: "04",
    title: { ko: "맞춤 체크리스트", en: "Personal checklist" },
    desc: {
      ko: "동반자·계절·관심사에 맞는 출발 전 준비 항목을 만들고, 체크한 내용은 이 브라우저에만 저장합니다.",
      en: "Build a pre-departure list for your companions, season and interests; ticks stay in this browser only.",
    },
    cta: { ko: "체크리스트 만들기", en: "Build my checklist" },
  },
  {
    key: "guide",
    no: "05",
    title: { ko: "현지 가이드 + 긴급 번호", en: "Local guide & emergency numbers" },
    desc: {
      ko: "공식 데이터 카드, 긴급 번호(110·119·영사콜센터), 돌피니 현장 비서와 모모씨 일정표로 이어집니다.",
      en: "Official data cards, emergency numbers, the Dolpini field assistant and a Momosee itinerary.",
    },
    cta: { ko: "현지 가이드 보기", en: "Open the guide" },
  },
];

export const jpEmergency = {
  police: { number: "110", label: { ko: "경찰", en: "Police" } as Localized },
  fire: { number: "119", label: { ko: "구급·소방", en: "Ambulance & fire" } as Localized },
  maritime: { number: "118", label: { ko: "해상 보안", en: "Coast guard (maritime)" } as Localized },
  jnto: {
    number: "050-3816-2787",
    tel: "+815038162787",
    label: { ko: "JNTO 방문자 핫라인", en: "JNTO Japan Visitor Hotline" } as Localized,
    note: { ko: "24시간 · 한국어 상담", en: "24 hours · multilingual" } as Localized,
  },
  consular: {
    number: "+82-2-3210-0404",
    tel: "+82232100404",
    label: { ko: "영사콜센터 (24시간)", en: "Consular call center (24h)" } as Localized,
    note: { ko: "해외에서 사고·분실·긴급 상황", en: "Accidents, loss, emergencies abroad" } as Localized,
  },
  disclaimer: {
    ko: "번호는 현지 사정으로 바뀔 수 있습니다 — 출발 전 공식 안내로 확인하세요.",
    en: "Numbers can change locally — confirm with official sources before departure.",
  } as Localized,
};

/* ── ② 입국·준비물 자가진단 ───────────────────────────────────────────── */

export type JpCheckAnswers = {
  nationality: "kr" | "other";
  purpose: "tourism" | "business" | "study" | "work";
  stay: "short" | "long";
  drive: boolean;
  pet: boolean;
};

export const jpCheckDefaults: JpCheckAnswers = {
  nationality: "kr",
  purpose: "tourism",
  stay: "short",
  drive: false,
  pet: false,
};

export const jpCheckLabels = {
  nationality: { ko: "국적", en: "Nationality" },
  purpose: { ko: "체류 목적", en: "Purpose of stay" },
  stay: { ko: "체류 기간", en: "Length of stay" },
  drive: { ko: "일본에서 운전할 예정", en: "Plan to drive in Japan" },
  pet: { ko: "반려동물 동반", en: "Travelling with a pet" },
};

export const jpCheckOptions = {
  nationality: [
    { value: "kr", label: { ko: "대한민국", en: "Republic of Korea" } },
    { value: "other", label: { ko: "그 외 국적", en: "Other nationality" } },
  ],
  purpose: [
    { value: "tourism", label: { ko: "관광·방문", en: "Tourism / visit" } },
    { value: "business", label: { ko: "상용·회의", en: "Business / meeting" } },
    { value: "study", label: { ko: "유학·연수", en: "Study" } },
    { value: "work", label: { ko: "취업·근무", en: "Work" } },
  ],
  stay: [
    { value: "short", label: { ko: "90일 이내", en: "90 days or less" } },
    { value: "long", label: { ko: "90일 초과", en: "More than 90 days" } },
  ],
} as const;

export const jpCheckAlways: Localized[] = [
  { ko: "여권 유효기간 확인 (출발 시 유효한 여권)", en: "Check your passport is valid for travel" },
  { ko: "Visit Japan Web 사전 등록 — 입국·세관 QR", en: "Pre-register on Visit Japan Web — immigration & customs QR" },
  { ko: "왕복 항공권과 숙소 주소", en: "Round-trip ticket and accommodation address" },
  { ko: "여행자 보험 가입", en: "Travel insurance" },
  { ko: "eSIM·로밍 또는 포켓 와이파이", en: "eSIM, roaming or pocket Wi-Fi" },
  { ko: "교통 IC 카드(Suica·ICOCA 등) 또는 휴대폰 IC", en: "Transit IC card (Suica, ICOCA, etc.) or phone IC" },
  { ko: "소액 엔화 현금 — 작은 가게·자판기 대비", en: "Some yen cash for small shops and vending machines" },
  { ko: "해외 결제 카드·컨택리스 결제 확인", en: "Overseas payment card and contactless payment checked" },
  { ko: "A형 변환 플러그 (100V · A형)", en: "Type A plug adapter (100V, type A)" },
  { ko: "상비약·복용 중인 약 챙기기", en: "Basic medicine and prescriptions packed" },
];

export const jpCheckExtra = {
  drive: {
    ko: "운전: 국제운전면허증 등 공식 절차를 출발 전 확인하세요.",
    en: "Driving: confirm the international driving permit and official steps before departure.",
  } as Localized,
  pet: {
    ko: "반려동물: 출발 전 동물검역 예약과 검역증명서 절차를 확인하세요.",
    en: "Pet: check the animal quarantine booking and certificate steps before departure.",
  } as Localized,
};

export const jpOfficialLinks: { id: string; label: Localized; url: string }[] = [
  {
    id: "mofa",
    label: { ko: "일본 외무성 — 비자 안내", en: "MOFA Japan — Visa information" },
    url: "https://www.mofa.go.jp/mofaj/toko/visa/index.html",
  },
  {
    id: "embassy",
    label: { ko: "주한일본대사관", en: "Embassy of Japan in Korea" },
    url: "https://www.kr.emb-japan.go.jp/",
  },
  {
    id: "isa",
    label: { ko: "출입국재류관리청", en: "Immigration Services Agency" },
    url: "https://www.moj.go.jp/isa/",
  },
  {
    id: "vjw",
    label: { ko: "Visit Japan Web", en: "Visit Japan Web" },
    url: "https://services.digital.go.jp/visit-japan-web/",
  },
  {
    id: "quarantine",
    label: { ko: "후생노동성 검역소", en: "Ministry of Health — Quarantine Station" },
    url: "https://www.forth.go.jp/",
  },
  {
    id: "aqs",
    label: { ko: "농림수산성 동물검역소", en: "MAFF Animal Quarantine Service" },
    url: "https://www.maff.go.jp/aqs/",
  },
  {
    id: "npa",
    label: { ko: "일본 경찰청 (운전면허)", en: "National Police Agency (driving)" },
    url: "https://www.npa.go.jp/",
  },
  {
    id: "jnto",
    label: { ko: "JNTO 일본관광국", en: "JNTO — Japan National Tourism Organization" },
    url: "https://www.jnto.go.jp/",
  },
];

/* ── ③ 도시 비교기 ───────────────────────────────────────────────────── */

export type JpCityKey = "tokyo" | "osaka" | "kyoto";

export const jpCities: Record<
  JpCityKey,
  {
    name: Localized;
    ja: string;
    tagline: Localized;
    bestFor: Localized;
    railFromTokyo: Localized;
    wikiKey: JpCityKey;
    /** 예상 경비 배수 — 기준(일본 평균) 대비 우리 추정값. 화면에 "추정"으로 표시한다. */
    factor: { lodging: number; food: number; transport: number; activity: number };
    strengths: Localized[];
  }
> = {
  tokyo: {
    name: { ko: "도쿄", en: "Tokyo" },
    ja: "東京",
    tagline: { ko: "밀도 높은 대도시 — 전시·쇼핑·미식·야경", en: "Dense capital — museums, shopping, food and night views" },
    bestFor: { ko: "첫 일본 여행 · 쇼핑 · 전시 · 야경", en: "First Japan trip · shopping · museums · night views" },
    railFromTokyo: { ko: "출발 도시", en: "Starting city" },
    wikiKey: "tokyo",
    factor: { lodging: 1.15, food: 1.1, transport: 1.05, activity: 1.1 },
    strengths: [
      { ko: "도쿄도 오픈 API에서 받은 자치구 관광 포인트 199건", en: "199 ward tourism points from the Tokyo Open API" },
      { ko: "도쿄도 오픈데이터 카탈로그 9,790개 데이터셋", en: "9,790 datasets in the Tokyo Open Data Catalog" },
      { ko: "하네다·나리타 공항과 촘촘한 철도망", en: "Haneda and Narita airports with a dense rail network" },
    ],
  },
  osaka: {
    name: { ko: "오사카", en: "Osaka" },
    ja: "大阪",
    tagline: { ko: "먹는 여행의 중심 — 시장 골목과 네온", en: "The eating capital — market lanes and neon" },
    bestFor: { ko: "먹고 마시는 여행 · 나라·고베 근교", en: "Food trips · day trips to Nara and Kobe" },
    railFromTokyo: { ko: "도쿄 → 신오사카 신칸센 약 2시간 30분 (노조미)", en: "Tokyo → Shin-Osaka: about 2h30m by Nozomi shinkansen" },
    wikiKey: "osaka",
    factor: { lodging: 0.95, food: 1.0, transport: 0.95, activity: 1.0 },
    strengths: [
      { ko: "위키데이터 관광 항목이 밀집한 간사이 중심 도시", en: "A Kansai hub with a dense cluster of Wikidata attractions" },
      { ko: "도톤보리·구로몬 시장 등 먹거리 동선", en: "Dotonbori and Kuromon market food routes" },
      { ko: "교토·나라·고베로 당일 이동이 짧음", en: "Short day trips to Kyoto, Nara and Kobe" },
    ],
  },
  kyoto: {
    name: { ko: "교토", en: "Kyoto" },
    ja: "京都",
    tagline: { ko: "천 년 고도 — 사찰·정원·골목", en: "A thousand-year capital — temples, gardens and lanes" },
    bestFor: { ko: "역사·사찰·정원 · 벚꽃과 단풍", en: "History, temples, gardens · blossoms and maples" },
    railFromTokyo: { ko: "도쿄 → 교토 신칸센 약 2시간 10분 (노조미)", en: "Tokyo → Kyoto: about 2h10m by Nozomi shinkansen" },
    wikiKey: "kyoto",
    factor: { lodging: 1.05, food: 1.05, transport: 0.95, activity: 1.05 },
    strengths: [
      { ko: "위키데이터 관광 항목이 도쿄·오사카보다 많음", en: "More Wikidata attractions than Tokyo or Osaka in this snapshot" },
      { ko: "아침 일찍 걷는 후시미이나리·기요미즈데라", en: "Fushimi Inari and Kiyomizu-dera early in the morning" },
      { ko: "오사카에서 30분 안쪽으로 이동 가능", en: "Reachable from Osaka in under 30 minutes" },
    ],
  },
};

export const jpCityKeys: JpCityKey[] = ["tokyo", "osaka", "kyoto"];

/* ── ④ 맞춤 체크리스트 ────────────────────────────────────────────────── */

export type JpChecklistTag =
  | "who:solo"
  | "who:friends"
  | "who:couple"
  | "who:family"
  | "who:senior"
  | "season:spring"
  | "season:summer"
  | "season:autumn"
  | "season:winter"
  | "interest:food"
  | "interest:onsen"
  | "interest:shopping"
  | "interest:history"
  | "interest:nature"
  | "interest:festival"
  | "flag:drive"
  | "flag:pet"
  | "flag:long";

export type JpChecklistItem = { id: string; label: Localized; tags: JpChecklistTag[] };

export const jpChecklistBase: JpChecklistItem[] = [
  { id: "passport", label: { ko: "여권 유효기간 6개월 이상 확인", en: "Passport valid for 6+ months" }, tags: [] },
  { id: "vjw", label: { ko: "Visit Japan Web 사전 등록(입국·세관 QR)", en: "Pre-register on Visit Japan Web (immigration & customs QR)" }, tags: [] },
  { id: "tickets", label: { ko: "왕복 항공권·숙소 예약 확인서 저장", en: "Round-trip flight and hotel confirmations saved" }, tags: [] },
  { id: "insurance", label: { ko: "여행자 보험 가입", en: "Travel insurance" }, tags: [] },
  { id: "esim", label: { ko: "eSIM·로밍 또는 포켓 와이파이 준비", en: "eSIM, roaming or pocket Wi-Fi ready" }, tags: [] },
  { id: "ic", label: { ko: "교통 IC 카드(Suica·ICOCA 등) 준비", en: "Transit IC card (Suica, ICOCA, etc.) ready" }, tags: [] },
  { id: "cash", label: { ko: "소액 엔화 현금 준비(작은 가게·자판기 대비)", en: "Some yen cash for small shops and vending machines" }, tags: [] },
  { id: "card", label: { ko: "해외 결제 카드·컨택리스 결제 확인", en: "Overseas card and contactless payment checked" }, tags: [] },
  { id: "plug", label: { ko: "A형 변환 플러그(100V·A형)", en: "Type A plug adapter (100V, type A)" }, tags: [] },
  { id: "copies", label: { ko: "여권·예약 사본 클라우드 저장", en: "Cloud copies of passport and bookings" }, tags: [] },
  { id: "meds", label: { ko: "상비약·복용 중인 약 챙기기", en: "Basic medicine and prescriptions packed" }, tags: [] },
];

export const jpChecklistExtra: JpChecklistItem[] = [
  { id: "spring", label: { ko: "벚꽃 성수기(3~4월) 숙소·신칸센 좌석 미리 예약", en: "Book blossom-season (Mar–Apr) stays and shinkansen seats early" }, tags: ["season:spring"] },
  { id: "summer", label: { ko: "장마·태풍철(6~8월) 우산·방수 가방, 일정에 여유 두기", en: "June–August rains and typhoons: umbrella, dry bag, flexible plan" }, tags: ["season:summer"] },
  { id: "autumn", label: { ko: "단풍 성수기(10~11월) 숙소 미리 예약, 아침 일찍 이동", en: "Autumn foliage (Oct–Nov): book stays early and move in the morning" }, tags: ["season:autumn"] },
  { id: "winter", label: { ko: "방한 외투·핫팩 — 눈·온천 여행이면 미끄럼 주의", en: "Winter coat and hand warmers; watch for ice on snow or onsen trips" }, tags: ["season:winter"] },
  { id: "solo", label: { ko: "혼자 여행: 캡슐호텔·카운터석 식당 후보 저장", en: "Solo: save capsule hotels and counter-seat restaurants" }, tags: ["who:solo"] },
  { id: "friends", label: { ko: "친구와: 2~4인룸 숙소·단체 예약 가능한 식당 확인", en: "With friends: check rooms for 2–4 and restaurants that take groups" }, tags: ["who:friends"] },
  { id: "couple", label: { ko: "둘 여행: 조용한 숙소·온천·전망 스팟 예약", en: "Couple: book a quiet stay, onsen and night-view spots" }, tags: ["who:couple"] },
  { id: "family", label: { ko: "가족 동반: 유모차 동선·아이 식당·다인실 숙소 확인", en: "Family: stroller routes, kid-friendly dining, multi-person room" }, tags: ["who:family"] },
  { id: "senior", label: { ko: "어르신 동반: 엘리베이터·좌석식·느긋한 동선 확인", en: "With seniors: elevators, seated dining, unhurried routes" }, tags: ["who:senior"] },
  { id: "food", label: { ko: "먹고 싶은 곳 3곳 미리 정하고 영업시간·휴무 확인", en: "Pick 3 restaurants ahead and check hours and closed days" }, tags: ["interest:food"] },
  { id: "onsen", label: { ko: "온천 이용 규칙(타투·수건) 미리 확인", en: "Check onsen rules (tattoos, towels) in advance" }, tags: ["interest:onsen"] },
  { id: "shopping", label: { ko: "면세 한도·환급 절차 확인, 여권 지참", en: "Check tax-free limits and bring your passport" }, tags: ["interest:shopping"] },
  { id: "history", label: { ko: "사찰·성곽 개방시간·입장료 확인", en: "Check temple and castle hours and admission" }, tags: ["interest:history"] },
  { id: "nature", label: { ko: "등산화·트레킹 일정, 날씨와 막차 시간 확인", en: "Hiking shoes, trail plan, weather and last-train times" }, tags: ["interest:nature"] },
  { id: "festival", label: { ko: "축제 일정·교통 통제 확인", en: "Check festival dates and road or train changes" }, tags: ["interest:festival"] },
  { id: "drive", label: { ko: "운전 예정: 국제운전면허증 등 공식 절차 확인", en: "Driving: check the international driving permit steps" }, tags: ["flag:drive"] },
  { id: "pet", label: { ko: "반려동물: 동물검역 예약·검역증명서 준비", en: "Pet: animal quarantine booking and certificate" }, tags: ["flag:pet"] },
  { id: "long", label: { ko: "90일 초과 체류: 재류자격(비자) 확인", en: "Stays over 90 days: confirm status of residence (visa)" }, tags: ["flag:long"] },
];

export const jpChecklistOptionGroups: {
  key: "who" | "season" | "interest";
  label: Localized;
  multi: boolean;
  options: { tag: JpChecklistTag; label: Localized }[];
}[] = [
  {
    key: "who",
    label: { ko: "동반자", en: "Who is coming" },
    multi: false,
    options: [
      { tag: "who:solo", label: { ko: "혼자", en: "Solo" } },
      { tag: "who:friends", label: { ko: "친구", en: "Friends" } },
      { tag: "who:couple", label: { ko: "둘(연인·배우자)", en: "Couple" } },
      { tag: "who:family", label: { ko: "가족", en: "Family" } },
      { tag: "who:senior", label: { ko: "어르신 동반", en: "With seniors" } },
    ],
  },
  {
    key: "season",
    label: { ko: "계절", en: "Season" },
    multi: false,
    options: [
      { tag: "season:spring", label: { ko: "봄 (3~5월)", en: "Spring (Mar–May)" } },
      { tag: "season:summer", label: { ko: "여름 (6~8월)", en: "Summer (Jun–Aug)" } },
      { tag: "season:autumn", label: { ko: "가을 (9~11월)", en: "Autumn (Sep–Nov)" } },
      { tag: "season:winter", label: { ko: "겨울 (12~2월)", en: "Winter (Dec–Feb)" } },
    ],
  },
  {
    key: "interest",
    label: { ko: "관심사 (여러 개)", en: "Interests (multiple)" },
    multi: true,
    options: [
      { tag: "interest:food", label: { ko: "미식", en: "Food" } },
      { tag: "interest:onsen", label: { ko: "온천", en: "Onsen" } },
      { tag: "interest:shopping", label: { ko: "쇼핑", en: "Shopping" } },
      { tag: "interest:history", label: { ko: "역사·사찰", en: "History & temples" } },
      { tag: "interest:nature", label: { ko: "자연·등산", en: "Nature & hiking" } },
      { tag: "interest:festival", label: { ko: "축제", en: "Festivals" } },
    ],
  },
];

/* ── ⑤ 현지 가이드 글 ─────────────────────────────────────────────────── */

export const jpGuideFaq: { q: Localized; a: Localized }[] = [
  {
    q: { ko: "일본에 비자 없이 갈 수 있나요?", en: "Can I visit Japan without a visa?" },
    a: {
      ko: "대한민국 여권 소지자는 관광·상용 등 단기 체류(90일 이내)에서 비자 없이 입국할 수 있습니다. 규정은 바뀔 수 있으니 출발 전 주한일본대사관과 일본 외무성 공지를 확인하세요.",
      en: "With a Republic of Korea passport, short stays (up to 90 days) for tourism or business are visa-free. Rules can change, so confirm with the Embassy of Japan and MOFA before departure.",
    },
  },
  {
    q: { ko: "도쿄·오사카·교토 중 처음이라면 어디가 좋나요?", en: "Tokyo, Osaka or Kyoto — which comes first?" },
    a: {
      ko: "쇼핑·전시·대도시 분위기는 도쿄, 먹거리와 근교 이동은 오사카, 사찰·정원·골목을 걷는 여행은 교토가 잘 맞습니다. 도시 비교기에서 예상 경비와 수집된 관광 항목 수를 나란히 볼 수 있습니다.",
      en: "Tokyo suits shopping, museums and big-city energy; Osaka suits food and day trips; Kyoto suits temples, gardens and lanes. The city comparer lines up estimated costs and collected attraction counts.",
    },
  },
  {
    q: { ko: "일본에서 긴급할 때 어디에 전화하나요?", en: "Who do I call in an emergency in Japan?" },
    a: {
      ko: "경찰 110, 구급·소방 119, 해상 118, JNTO 방문자 핫라인 050-3816-2787, 영사콜센터 +82-2-3210-0404(24시간)입니다. 번호는 현지 사정으로 바뀔 수 있으니 출발 전 공식 안내로 확인하세요.",
      en: "Police 110, ambulance and fire 119, maritime 118, the JNTO Japan Visitor Hotline 050-3816-2787, and the Korean consular call center +82-2-3210-0404 (24h). Numbers can change, so confirm before departure.",
    },
  },
  {
    q: { ko: "예산은 어느 정도 잡아야 하나요?", en: "How much should I budget for Japan?" },
    a: {
      ko: "예산 계산기에서 일수·인원·스타일을 고르면 항공·숙소·식비·교통·액티비티·예비비로 나눠 1인 기준 예상치를 보여 드립니다. 환율과 성수기 요금에 따라 달라지는 예상치입니다.",
      en: "In the budget calculator, choose days, party and style to split flight, lodging, food, transport, activities and a buffer per person. It is an estimate that moves with exchange rates and peak season.",
    },
  },
  {
    q: { ko: "환율과 데이터는 어디서 가져오나요?", en: "Where do the exchange rate and data come from?" },
    a: {
      ko: "환율은 ECB 기준환율(Frankfurter), 관광 포인트는 도쿄도 오픈 API, 데이터셋 목록은 도쿄도 카탈로그와 e-Gov, 산 표고는 국토지리원, 날씨는 기상청, 관광 항목은 Wikidata에서 키 없이 수집합니다. 수집일과 출처는 페이지 하단에 적습니다.",
      en: "The rate is the ECB reference rate via Frankfurter; tourism points come from the Tokyo Open API; datasets from the Tokyo catalog and e-Gov; elevations from GSI; weather from JMA; attractions from Wikidata — all collected without API keys. Collection date and sources appear at the bottom of each page.",
    },
  },
];

export const jpFieldPrompts = {
  ko: "일본 여행 현장 비서가 필요해. 긴급 연락처와 쓸 수 있는 일본어 회화를 알려 줘.",
  en: "I'm travelling in Japan. Give me emergency contacts and useful Japanese phrases.",
};

export const jpMomoseeUrl = "https://chatdolpini.com/planner/";
