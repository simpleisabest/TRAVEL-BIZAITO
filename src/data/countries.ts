import type { Localized } from "@/i18n";

export type CountryCode = "kr" | "jp" | "vn" | "th" | "tw" | "sg" | "us" | "au" | "fr" | "it" | "es";
export type Region = "asia" | "europe" | "americas" | "oceania";
export type ThemeKey =
  | "food"
  | "nature"
  | "city"
  | "history"
  | "beach"
  | "shopping"
  | "festival"
  | "camping"
  | "family"
  | "photo";

export type Highlight = {
  name: Localized;
  area: Localized;
  why: Localized;
  themes: ThemeKey[];
};

export type DayItem = { time: string; title: Localized; note?: Localized };
export type DaySeed = { title: Localized; items: DayItem[] };

export type Country = {
  code: CountryCode;
  iso: string;
  flag: string;
  region: Region;
  name: Localized;
  nameLocal: string;
  capital: Localized;
  currency: { code: string; symbol: string; krwPerUnit: number; unit: string };
  languages: Localized;
  timezone: Localized;
  plug: { shape: string; volt: string };
  drive: "left" | "right";
  /** 1~12 */
  bestMonths: number[];
  bestNote: Localized;
  tagline: Localized;
  intro: Localized;
  /** 1인 기준 경비(원). balanced 스타일 기준값. */
  budget: { flight: number; lodging: number; food: number; transport: number; activity: number };
  highlights: Highlight[];
  daySeeds: DaySeed[];
  checklist: { id: string; label: Localized }[];
  entry: Localized;
  festivals: string[];
  deals: string[];
  photos: string[];
  /** 추천 점수에 쓰는 테마 가중치 */
  strengths: ThemeKey[];
};

export const countries: readonly Country[] = [
  {
    code: "kr",
    iso: "KR",
    flag: "🇰🇷",
    region: "asia",
    name: { ko: "대한민국", en: "South Korea" },
    nameLocal: "대한민국",
    capital: { ko: "서울", en: "Seoul" },
    currency: { code: "KRW", symbol: "₩", krwPerUnit: 1, unit: "1원" },
    languages: { ko: "한국어", en: "Korean" },
    timezone: { ko: "UTC+9 · 한국과 같음", en: "UTC+9 · same as Korea" },
    plug: { shape: "C/F", volt: "220V" },
    drive: "right",
    bestMonths: [4, 5, 10, 11],
    bestNote: {
      ko: "4~5월과 10~11월이 가장 편합니다. 7~8월은 장마와 폭염, 12~2월은 강추위를 각오하세요.",
      en: "April–May and October–November are the sweet spots; expect monsoon heat in July–August and hard cold in December–February.",
    },
    tagline: { ko: "가까울수록 자주 가야 하는 나라", en: "Close enough to visit often" },
    intro: {
      ko: "서울의 궁과 골목, 부산의 바다, 제주의 오름과 강원의 산까지 이동 거리가 짧습니다. KTX와 고속버스만으로도 한 주에 세 가지 얼굴을 볼 수 있어, 첫 여행지로도 다시 찾는 곳으로도 좋습니다.",
      en: "Palaces and alleys in Seoul, the sea in Busan, volcanic hills in Jeju, mountains in Gangwon — short hops apart. Rail and express buses alone can show you three different Koreas in a week.",
    },
    budget: { flight: 0, lodging: 95000, food: 46000, transport: 21000, activity: 19000 },
    highlights: [
      {
        name: { ko: "경복궁과 북촌", en: "Gyeongbokgung & Bukchon" },
        area: { ko: "서울 종로", en: "Jongno, Seoul" },
        why: { ko: "오전에 궁을 돌고 북촌 한옥 골목으로 이어지면 반나절이 꽉 찹니다.", en: "Palace in the morning, hanok alleys of Bukchon after — a full half day." },
        themes: ["history", "city", "photo"],
      },
      {
        name: { ko: "해운대와 광안리", en: "Haeundae & Gwangalli" },
        area: { ko: "부산", en: "Busan" },
        why: { ko: "낮에는 해운대, 밤에는 광안대교 야경. KTX로 서울에서 두 시간 반입니다.", en: "Haeundae by day, the Gwangandaegyo bridge lights by night — 2.5 hours from Seoul by KTX." },
        themes: ["beach", "city", "food"],
      },
      {
        name: { ko: "성산일출봉과 오름", en: "Seongsan Ilchulbong" },
        area: { ko: "제주", en: "Jeju" },
        why: { ko: "일출 시간에 맞춰 오르면 분화구와 바다가 한 장에 담깁니다.", en: "Climb for sunrise and the crater and sea land in one frame." },
        themes: ["nature", "photo", "family"],
      },
      {
        name: { ko: "전주 한옥마을", en: "Jeonju Hanok Village" },
        area: { ko: "전북 전주", en: "Jeonju, Jeonbuk" },
        why: { ko: "한옥 골목과 비빔밥, 막걸리 골목이 한 동네에 모여 있습니다.", en: "Hanok lanes, bibimbap and a makgeolli alley in one neighbourhood." },
        themes: ["history", "food"],
      },
      {
        name: { ko: "설악산·북한산", en: "Seoraksan & Bukhansan" },
        area: { ko: "강원·서울", en: "Gangwon / Seoul" },
        why: { ko: "서울 안에서 반나절 등산이 가능하고, 설악은 단풍철이 압권입니다.", en: "A half-day hike inside Seoul; Seoraksan peaks in autumn colour." },
        themes: ["nature", "camping"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "서울 도심 · 궁과 시장", en: "Seoul core · palaces and markets" },
        items: [
          { time: "09:30", title: { ko: "경복궁 수문장 교대식", en: "Gyeongbokgung guard change" }, note: { ko: "화요일 휴무", en: "Closed Tuesdays" } },
          { time: "12:00", title: { ko: "광장시장 점심", en: "Lunch at Gwangjang market" } },
          { time: "15:00", title: { ko: "북촌 한옥마을 산책", en: "Bukchon hanok walk" } },
          { time: "19:00", title: { ko: "청계천 야경", en: "Cheonggyecheon at night" } },
        ],
      },
      {
        title: { ko: "부산 · 바다와 야시장", en: "Busan · sea and night market" },
        items: [
          { time: "10:00", title: { ko: "감천문화마을", en: "Gamcheon culture village" } },
          { time: "13:00", title: { ko: "자갈치시장", en: "Jagalchi fish market" } },
          { time: "16:30", title: { ko: "해운대 해변", en: "Haeundae beach" } },
          { time: "20:00", title: { ko: "광안리 야경", en: "Gwangalli night view" } },
        ],
      },
      {
        title: { ko: "제주 · 오름과 바다", en: "Jeju · hills and sea" },
        items: [
          { time: "08:00", title: { ko: "성산일출봉 일출", en: "Sunrise at Seongsan Ilchulbong" } },
          { time: "11:00", title: { ko: "섭지코지 산책", en: "Seopjikoji walk" } },
          { time: "14:00", title: { ko: "오름 트레킹(용눈이오름)", en: "Yongnuni oreum trail" } },
          { time: "18:00", title: { ko: "흑돼지 저녁", en: "Black pork dinner" } },
        ],
      },
    ],
    checklist: [
      { id: "kr-tmoney", label: { ko: "티머니·교통카드 충전", en: "Top up a transit card" } },
      { id: "kr-ktx", label: { ko: "KTX·버스 예매(명절 성수기)", en: "Book KTX or bus seats (holiday rush)" } },
      { id: "kr-parking", label: { ko: "렌터카·주차 예약", en: "Rental car and parking booked" } },
    ],
    entry: {
      ko: "내국인은 신분증만 있으면 됩니다. 외국인 방문객은 K-ETA 대상국이면 사전 신청, 그 밖의 국가는 비자 또는 무비자 협정을 확인하세요.",
      en: "Koreans need only ID. Visitors from K-ETA countries apply in advance; otherwise check visa or visa-waiver status.",
    },
    festivals: ["ice-fishing", "gunhangje", "boseong-tea", "busan-fireworks", "seoul-lantern"],
    deals: ["myrealtrip-stay", "yanolja-domestic", "goodchoice-domestic", "rail-korail"],
    photos: ["/blog-images/kr-1.jpg", "/blog-images/kr-2.jpg"],
    strengths: ["city", "food", "nature", "camping", "festival"],
  },
  {
    code: "jp",
    iso: "JP",
    flag: "🇯🇵",
    region: "asia",
    name: { ko: "일본", en: "Japan" },
    nameLocal: "日本",
    capital: { ko: "도쿄", en: "Tokyo" },
    currency: { code: "JPY", symbol: "¥", krwPerUnit: 9.3, unit: "100엔" },
    languages: { ko: "일본어", en: "Japanese" },
    timezone: { ko: "UTC+9 · 한국과 같음", en: "UTC+9 · same as Korea" },
    plug: { shape: "A", volt: "100V" },
    drive: "left",
    bestMonths: [3, 4, 5, 10, 11],
    bestNote: {
      ko: "3월 말~4월 벚꽃, 10~11월 단풍이 최고입니다. 6월 장마와 8월 태풍철은 피하는 편이 좋습니다.",
      en: "Late March–April for blossoms, October–November for maples. Skip the June rains and the August typhoon window if you can.",
    },
    tagline: { ko: "비행 두 시간, 취향은 무한", en: "Two hours away, endlessly specific" },
    intro: {
      ko: "도쿄의 밀도, 교토의 오래된 골목, 오사카의 시장 골목, 홋카이도의 설경까지 도시마다 성격이 다릅니다. 철도망이 촘촘해서 이동 계획만 잘 세우면 짧은 일정에도 알찹니다.",
      en: "Tokyo's density, Kyoto's old lanes, Osaka's market streets, Hokkaido's snow — each city has its own character. The rail network is so dense that a short trip still feels full.",
    },
    budget: { flight: 340000, lodging: 105000, food: 52000, transport: 17000, activity: 21000 },
    highlights: [
      {
        name: { ko: "기요미즈데라·후시미이나리", en: "Kiyomizu-dera & Fushimi Inari" },
        area: { ko: "교토", en: "Kyoto" },
        why: { ko: "오전 일찍 후시미를 오르면 사람이 적습니다. 기요미즈데라는 오후 빛이 좋습니다.", en: "Climb Fushimi early to beat the crowd; Kiyomizu looks best in afternoon light." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "아사쿠사·스미다 강", en: "Asakusa & Sumida river" },
        area: { ko: "도쿄", en: "Tokyo" },
        why: { ko: "센소지 절과 강변 산책을 묶으면 반나절. 저녁엔 스카이라인 야경으로 이어집니다.", en: "Sensoji temple plus a riverside walk is half a day; the skyline finishes the evening." },
        themes: ["city", "history", "photo"],
      },
      {
        name: { ko: "도톤보리·구로몬 시장", en: "Dotonbori & Kuromon market" },
        area: { ko: "오사카", en: "Osaka" },
        why: { ko: "먹는 여행의 중심. 시장에서 점심, 밤에는 도톤보리 네온.", en: "Ground zero for eating trips: market lunch, Dotonbori neon at night." },
        themes: ["food", "city"],
      },
      {
        name: { ko: "가와구치코·후지산", en: "Lake Kawaguchi & Mt. Fuji" },
        area: { ko: "야마나시", en: "Yamanashi" },
        why: { ko: "맑은 날 오전에 호수 북안에서 산이 가장 잘 보입니다.", en: "On a clear morning the north shore gives the cleanest view." },
        themes: ["nature", "photo"],
      },
      {
        name: { ko: "노보리베쓰·설경 온천", en: "Noboribetsu & snow onsen" },
        area: { ko: "홋카이도", en: "Hokkaido" },
        why: { ko: "12~2월은 눈 속 노천탕. 삿포로 눈축제와 묶기 좋습니다.", en: "December–February means outdoor baths in snow, an easy pairing with the Sapporo snow festival." },
        themes: ["nature", "festival"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "교토 · 절과 골목", en: "Kyoto · temples and lanes" },
        items: [
          { time: "08:00", title: { ko: "후시미이나리 센본도리", en: "Fushimi Inari torii walk" } },
          { time: "11:30", title: { ko: "기요미즈데라", en: "Kiyomizu-dera" } },
          { time: "14:00", title: { ko: "산넨자카·니넨자카", en: "Sannenzaka & Ninenzaka" } },
          { time: "18:00", title: { ko: "기온 거리 저녁", en: "Dinner in Gion" } },
        ],
      },
      {
        title: { ko: "도쿄 · 도심과 야경", en: "Tokyo · city and lights" },
        items: [
          { time: "09:30", title: { ko: "센소지·나카미세", en: "Sensoji & Nakamise" } },
          { time: "13:00", title: { ko: "시부야·하라주쿠", en: "Shibuya & Harajuku" } },
          { time: "17:00", title: { ko: "도쿄도청 전망실(무료)", en: "Tokyo Metropolitan Gov. observatory (free)" } },
          { time: "19:30", title: { ko: "신주쿠 골목 식당", en: "Shinjuku alley dinner" } },
        ],
      },
      {
        title: { ko: "오사카 · 시장과 성", en: "Osaka · market and castle" },
        items: [
          { time: "09:30", title: { ko: "오사카성 공원", en: "Osaka Castle park" } },
          { time: "12:30", title: { ko: "구로몬 시장 점심", en: "Kuromon market lunch" } },
          { time: "15:30", title: { ko: "신사이바시 쇼핑", en: "Shinsaibashi shopping" } },
          { time: "20:00", title: { ko: "도톤보리 야경", en: "Dotonbori at night" } },
        ],
      },
    ],
    checklist: [
      { id: "jp-adapter", label: { ko: "A형 변환 플러그(100V)", en: "Type A plug adapter (100V)" } },
      { id: "jp-ic", label: { ko: "교통카드(Suica·ICOCA) 준비", en: "Transit IC card ready" } },
      { id: "jp-cash", label: { ko: "소액 현금(작은 가게 대비)", en: "Some cash for small shops" } },
      { id: "jp-rail", label: { ko: "신칸센·특급 좌석 예약", en: "Shinkansen or limited express seats" } },
    ],
    entry: {
      ko: "한국 여권 소지자는 단기 관광 무비자로 입국할 수 있습니다(체류 가능 일수와 규정은 변경될 수 있음). 여권 유효기간이 충분한지, 방문 목적과 기간을 확인하세요.",
      en: "Korean passport holders can enter visa-free for short tourism; the permitted stay and rules can change. Check passport validity, purpose and length of stay.",
    },
    festivals: ["sapporo-snow", "tokyo-sakura", "ginzan-lantern", "sumida-hanabi"],
    deals: ["myrealtrip-flight", "klook-japan", "agoda-stay", "airalo-esim"],
    photos: ["/blog-images/jp-1.jpg", "/blog-images/jp-2.jpg"],
    strengths: ["food", "city", "history", "photo", "festival"],
  },
  {
    code: "vn",
    iso: "VN",
    flag: "🇻🇳",
    region: "asia",
    name: { ko: "베트남", en: "Vietnam" },
    nameLocal: "Việt Nam",
    capital: { ko: "하노이", en: "Hanoi" },
    currency: { code: "VND", symbol: "₫", krwPerUnit: 5.3, unit: "10,000동" },
    languages: { ko: "베트남어", en: "Vietnamese" },
    timezone: { ko: "UTC+7 · 한국보다 2시간 느림", en: "UTC+7 · two hours behind Korea" },
    plug: { shape: "A·C", volt: "220V" },
    drive: "right",
    bestMonths: [11, 12, 1, 2, 3],
    bestNote: {
      ko: "북부는 11~3월이 건기로 걷기 좋고, 남부는 12~4월이 맑습니다. 5~10월은 우기라 오후 소나기가 잦습니다.",
      en: "Dry season in the north runs November–March; the south is clearest December–April. May–October brings afternoon downpours.",
    },
    tagline: { ko: "커피 한 잔 값으로 반나절이 가는 나라", en: "Half a day costs a cup of coffee" },
    intro: {
      ko: "하노이의 오래된 상점가, 호이안의 등불, 하롱베이의 섬들, 호찌민의 카페 골목까지. 도시 간 이동은 국내선이 저렴하고, 물가가 낮아 오래 머무는 여행에 유리합니다.",
      en: "Hanoi's old quarter, Hoi An's lanterns, the islets of Ha Long Bay, Ho Chi Minh City's cafe lanes. Domestic flights are cheap and the cost of living is low — good for long stays.",
    },
    budget: { flight: 430000, lodging: 62000, food: 32000, transport: 11000, activity: 24000 },
    highlights: [
      {
        name: { ko: "호이안 올드타운", en: "Hoi An ancient town" },
        area: { ko: "꽝남", en: "Quang Nam" },
        why: { ko: "음력 14일 등불 축제에는 거리 전체가 불을 끄고 등만 켭니다.", en: "On the 14th of the lunar month the whole town turns its lights off for lanterns." },
        themes: ["history", "photo", "food"],
      },
      {
        name: { ko: "하롱베이", en: "Ha Long Bay" },
        area: { ko: "꽝닌", en: "Quang Ninh" },
        why: { ko: "1박 크루즈로 섬 사이 일몰·일출을 함께 보는 일정이 일반적입니다.", en: "An overnight cruise usually gets you sunset and sunrise among the limestone islets." },
        themes: ["nature", "photo"],
      },
      {
        name: { ko: "하노이 36거리", en: "Hanoi old quarter" },
        area: { ko: "하노이", en: "Hanoi" },
        why: { ko: "호안끼엠 호수 둘레 골목에 커피·쌀국수·맥주집이 밀집해 있습니다.", en: "Around Hoan Kiem lake: coffee, pho and beer corners packed together." },
        themes: ["food", "city"],
      },
      {
        name: { ko: "다낭 미케 비치", en: "My Khe beach, Da Nang" },
        area: { ko: "다낭", en: "Da Nang" },
        why: { ko: "호이안과 40분 거리. 오전 바다, 오후 올드타운 조합이 좋습니다.", en: "40 minutes from Hoi An: beach morning, old town afternoon." },
        themes: ["beach", "family"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "하노이 · 호수와 골목", en: "Hanoi · lake and lanes" },
        items: [
          { time: "08:00", title: { ko: "쌀국수 아침", en: "Pho for breakfast" } },
          { time: "10:00", title: { ko: "호안끼엠 호수·응옥선 사당", en: "Hoan Kiem lake & Ngoc Son temple" } },
          { time: "14:00", title: { ko: "36거리 산책·커피", en: "Old quarter walk and coffee" } },
          { time: "19:00", title: { ko: "맥주 거리(따 히엔)", en: "Ta Hien beer street" } },
        ],
      },
      {
        title: { ko: "호이안 · 등불과 시장", en: "Hoi An · lanterns and market" },
        items: [
          { time: "09:00", title: { ko: "올드타운 자전거", en: "Old town by bicycle" } },
          { time: "12:00", title: { ko: "까오러우 점심", en: "Cao lau lunch" } },
          { time: "16:00", title: { ko: "안방 해변", en: "An Bang beach" } },
          { time: "19:30", title: { ko: "투본 강 등불 배", en: "Lantern boat on Thu Bon river" } },
        ],
      },
      {
        title: { ko: "하롱베이 · 크루즈", en: "Ha Long Bay · cruise" },
        items: [
          { time: "08:00", title: { ko: "하노이 출발(차로 2시간 30분)", en: "Leave Hanoi (2.5h drive)" } },
          { time: "12:30", title: { ko: "승선·점심", en: "Board and lunch" } },
          { time: "15:30", title: { ko: "동굴·카약", en: "Cave and kayak stop" } },
          { time: "18:30", title: { ko: "갑판 일몰", en: "Sunset on deck" } },
        ],
      },
    ],
    checklist: [
      { id: "vn-visa", label: { ko: "입국 규정·체류일 확인", en: "Check entry rules and permitted stay" } },
      { id: "vn-cash", label: { ko: "동(VND) 현금 준비", en: "Some dong in cash" } },
      { id: "vn-grab", label: { ko: "호출 앱(Grab) 설치", en: "Ride-hailing app installed" } },
      { id: "vn-mosquito", label: { ko: "모기 기피제", en: "Mosquito repellent" } },
    ],
    entry: {
      ko: "한국 여권 소지자는 단기 관광 목적이면 비자 없이 입국할 수 있는 것으로 알려져 있으나, 체류 가능 일수는 협정 개정으로 바뀝니다. 출발 전 베트남 출입국 공식 안내를 확인하세요.",
      en: "Korean passport holders are generally admitted for short tourism without a visa, but the permitted stay changes with treaty revisions. Confirm with Vietnam's official immigration notice.",
    },
    festivals: ["hoian-lantern", "danang-fireworks", "hue-festival"],
    deals: ["myrealtrip-activity", "klook-vietnam", "agoda-stay", "airalo-esim"],
    photos: ["/blog-images/vn-1.jpg", "/blog-images/vn-2.jpg"],
    strengths: ["food", "beach", "nature", "photo"],
  },
  {
    code: "th",
    iso: "TH",
    flag: "🇹🇭",
    region: "asia",
    name: { ko: "태국", en: "Thailand" },
    nameLocal: "ประเทศไทย",
    capital: { ko: "방콕", en: "Bangkok" },
    currency: { code: "THB", symbol: "฿", krwPerUnit: 39, unit: "1바트" },
    languages: { ko: "태국어", en: "Thai" },
    timezone: { ko: "UTC+7 · 한국보다 2시간 느림", en: "UTC+7 · two hours behind Korea" },
    plug: { shape: "A·B·C", volt: "220V" },
    drive: "left",
    bestMonths: [11, 12, 1, 2],
    bestNote: {
      ko: "11~2월이 건기로 가장 쾌적합니다. 4월 송크란은 물놀이 축제, 5~10월은 우기입니다.",
      en: "November–February is the dry, comfortable window. April brings Songkran; May–October is the wet season.",
    },
    tagline: { ko: "더위와 야시장, 그리고 사원", en: "Heat, night markets and temple roofs" },
    intro: {
      ko: "방콕은 사원과 쇼핑몰, 야시장이 한 도시에 겹쳐 있고, 북쪽 치앙마이는 산과 사원, 남쪽 섬들은 바다가 중심입니다. 국내선이 저렴해 한 번에 두 지역을 묶는 일정이 흔합니다.",
      en: "Bangkok stacks temples, malls and night markets in one city; Chiang Mai is mountains and temples; the southern islands are sea. Cheap domestic flights make two-region trips normal.",
    },
    budget: { flight: 520000, lodging: 78000, food: 38000, transport: 13000, activity: 27000 },
    highlights: [
      {
        name: { ko: "왓아룬·짜오프라야 강", en: "Wat Arun & Chao Phraya" },
        area: { ko: "방콕", en: "Bangkok" },
        why: { ko: "해질 무렵 강 건너에서 보는 탑이 가장 좋습니다. 페리 한 장이면 이동됩니다.", en: "Best from across the river at dusk; a ferry ticket covers the crossing." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "짜뚜짝 주말시장", en: "Chatuchak weekend market" },
        area: { ko: "방콕", en: "Bangkok" },
        why: { ko: "토·일만 열리는 대형 시장. 오전 일찍 가야 덜 덥습니다.", en: "Weekend-only sprawl; go early before the heat." },
        themes: ["shopping", "food"],
      },
      {
        name: { ko: "치앙마이 올드시티", en: "Chiang Mai old city" },
        area: { ko: "치앙마이", en: "Chiang Mai" },
        why: { ko: "사원이 모여 있고, 저녁엔 나이트 바자와 산책이 이어집니다.", en: "Temples cluster inside the moat; night bazaar follows." },
        themes: ["history", "food"],
      },
      {
        name: { ko: "끄라비·피피섬", en: "Krabi & Phi Phi" },
        area: { ko: "남부", en: "South" },
        why: { ko: "배로 섬을 도는 투어가 일정의 중심. 우기에는 파도에 유의하세요.", en: "Boat island-hopping is the core; watch the swell in the wet season." },
        themes: ["beach", "nature", "family"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "방콕 · 사원과 강", en: "Bangkok · temples and river" },
        items: [
          { time: "08:30", title: { ko: "왕궁", en: "Grand Palace" }, note: { ko: "긴 바지·어깨 가림 필요", en: "Long trousers, shoulders covered" } },
          { time: "12:00", title: { ko: "왓포 사원·마사지 학교", en: "Wat Pho and massage school" } },
          { time: "16:30", title: { ko: "짜오프라야 페리", en: "Chao Phraya ferry" } },
          { time: "18:30", title: { ko: "왓아룬 일몰", en: "Wat Arun at sunset" } },
        ],
      },
      {
        title: { ko: "방콕 · 시장과 쇼핑", en: "Bangkok · market day" },
        items: [
          { time: "09:00", title: { ko: "짜뚜짝 시장", en: "Chatuchak market" } },
          { time: "13:00", title: { ko: "아이콘시암", en: "ICONSIAM" } },
          { time: "17:00", title: { ko: "루프탑 전망대", en: "Rooftop viewpoint" } },
          { time: "20:00", title: { ko: "야시장 저녁", en: "Night market dinner" } },
        ],
      },
      {
        title: { ko: "치앙마이 · 사원과 산", en: "Chiang Mai · temples and hills" },
        items: [
          { time: "09:00", title: { ko: "왓 프라싱", en: "Wat Phra Singh" } },
          { time: "11:00", title: { ko: "도이수텝", en: "Doi Suthep" } },
          { time: "15:00", title: { ko: "님만해민 카페 거리", en: "Nimmanhaemin cafes" } },
          { time: "19:00", title: { ko: "선데이 마켓", en: "Sunday walking street" } },
        ],
      },
    ],
    checklist: [
      { id: "th-dress", label: { ko: "사원용 복장(어깨·무릎 가림)", en: "Temple-appropriate clothing" } },
      { id: "th-sim", label: { ko: "유심·eSIM", en: "SIM or eSIM" } },
      { id: "th-sunscreen", label: { ko: "자외선 차단제", en: "Sunscreen" } },
      { id: "th-cash", label: { ko: "바트 현금(시장·노점)", en: "Baht cash for markets" } },
    ],
    entry: {
      ko: "한국 여권 소지자는 단기 관광 무비자로 입국할 수 있는 것으로 알려져 있으나 체류 일수는 변경될 수 있습니다. 출발 전 태국 이민국 공지를 확인하세요.",
      en: "Korean passport holders are generally admitted visa-free for short tourism, though the permitted stay can change. Check Thai immigration notices.",
    },
    festivals: ["songkran", "loy-krathong", "chiangmai-yi-peng"],
    deals: ["myrealtrip-activity", "klook-thailand", "agoda-stay", "airalo-esim"],
    photos: ["/blog-images/th-1.jpg", "/blog-images/th-2.jpg"],
    strengths: ["food", "beach", "history", "shopping", "festival"],
  },
  {
    code: "tw",
    iso: "TW",
    flag: "🇹🇼",
    region: "asia",
    name: { ko: "대만", en: "Taiwan" },
    nameLocal: "臺灣",
    capital: { ko: "타이베이", en: "Taipei" },
    currency: { code: "TWD", symbol: "NT$", krwPerUnit: 43, unit: "1대만달러" },
    languages: { ko: "중국어(번체)", en: "Mandarin (traditional)" },
    timezone: { ko: "UTC+8 · 한국보다 1시간 느림", en: "UTC+8 · one hour behind Korea" },
    plug: { shape: "A", volt: "110V" },
    drive: "right",
    bestMonths: [10, 11, 12, 3, 4],
    bestNote: {
      ko: "10~4월이 걷기 좋습니다. 7~9월은 태풍과 소나기가 잦고, 12~2월 타이베이는 비가 많습니다.",
      en: "October–April is the walking season. July–September brings typhoons; Taipei is wet in December–February.",
    },
    tagline: { ko: "야시장과 온천, 두 시간 거리", en: "Night markets and hot springs, two hours away" },
    intro: {
      ko: "타이베이 한 도시만으로도 야시장·사원·온천·전망대가 다 됩니다. 지하철과 버스가 촘촘하고, 기차로 1시간이면 지우펀·예류 같은 근교로 나갈 수 있습니다.",
      en: "Taipei alone covers night markets, temples, hot springs and viewpoints. Metro and buses are dense, and an hour by train reaches Jiufen or Yehliu.",
    },
    budget: { flight: 380000, lodging: 88000, food: 44000, transport: 12000, activity: 22000 },
    highlights: [
      {
        name: { ko: "스린 야시장", en: "Shilin night market" },
        area: { ko: "타이베이", en: "Taipei" },
        why: { ko: "지하철 한 정거장. 닭튀김·버블티·오징어구이가 한 골목에 있습니다.", en: "One metro stop: fried chicken, bubble tea and squid in one lane." },
        themes: ["food", "city"],
      },
      {
        name: { ko: "지우펀", en: "Jiufen" },
        area: { ko: "신베이", en: "New Taipei" },
        why: { ko: "산비탈 골목에 홍등이 켜지는 해질 무렵이 가장 좋습니다.", en: "Best at dusk when red lanterns come on along the hillside lanes." },
        themes: ["photo", "history"],
      },
      {
        name: { ko: "베이터우 온천", en: "Beitou hot springs" },
        area: { ko: "타이베이", en: "Taipei" },
        why: { ko: "지하철로 30분. 반나절이면 온천과 박물관을 함께 볼 수 있습니다.", en: "30 minutes by metro; half a day covers the springs and the museum." },
        themes: ["nature"],
      },
      {
        name: { ko: "타이베이 101", en: "Taipei 101" },
        area: { ko: "타이베이", en: "Taipei" },
        why: { ko: "해질 무렵 전망대에 올라가면 도시가 불 켜질 때를 볼 수 있습니다.", en: "Go up at dusk to watch the city switch its lights on." },
        themes: ["city", "photo"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "타이베이 시내", en: "Central Taipei" },
        items: [
          { time: "09:00", title: { ko: "중정기념당", en: "Chiang Kai-shek Memorial" } },
          { time: "11:30", title: { ko: "융캉제 소고기국수", en: "Beef noodles on Yongkang street" } },
          { time: "15:00", title: { ko: "시먼딩", en: "Ximending" } },
          { time: "19:00", title: { ko: "스린 야시장", en: "Shilin night market" } },
        ],
      },
      {
        title: { ko: "지우펀·스펀", en: "Jiufen & Shifen" },
        items: [
          { time: "09:30", title: { ko: "타이베이역 출발", en: "Depart Taipei Main" } },
          { time: "11:00", title: { ko: "스펀 천등", en: "Shifen sky lantern" } },
          { time: "14:00", title: { ko: "지우펀 골목", en: "Jiufen lanes" } },
          { time: "18:30", title: { ko: "홍등 켜질 때", en: "Lanterns come on" } },
        ],
      },
      {
        title: { ko: "온천과 박물관", en: "Springs and museum" },
        items: [
          { time: "10:00", title: { ko: "국립고궁박물원", en: "National Palace Museum" } },
          { time: "14:00", title: { ko: "베이터우 온천", en: "Beitou hot springs" } },
          { time: "17:30", title: { ko: "탐수이 일몰", en: "Tamsui sunset" } },
          { time: "20:00", title: { ko: "스린 야시장", en: "Shilin night market" } },
        ],
      },
    ],
    checklist: [
      { id: "tw-adapter", label: { ko: "A형 변환 플러그(110V)", en: "Type A plug adapter (110V)" } },
      { id: "tw-easycard", label: { ko: "이지카드(교통카드)", en: "EasyCard transit card" } },
      { id: "tw-typhoon", label: { ko: "여름철 태풍 공지 확인", en: "Check typhoon notices in summer" } },
    ],
    entry: {
      ko: "한국 여권 소지자는 단기 관광 무비자로 입국할 수 있는 것으로 알려져 있습니다. 체류 일수와 규정은 변경될 수 있으니 출발 전 대만 공식 안내를 확인하세요.",
      en: "Korean passport holders are generally admitted visa-free for short tourism. Check Taiwan's official notice for the current permitted stay.",
    },
    festivals: ["taipei-lantern", "pingxi-sky", "taipei-101-nye"],
    deals: ["klook-taiwan", "agoda-stay", "airalo-esim", "myrealtrip-activity"],
    photos: ["/blog-images/tw-1.jpg", "/blog-images/tw-2.jpg"],
    strengths: ["food", "city", "history", "shopping"],
  },
  {
    code: "sg",
    iso: "SG",
    flag: "🇸🇬",
    region: "asia",
    name: { ko: "싱가포르", en: "Singapore" },
    nameLocal: "Singapore",
    capital: { ko: "싱가포르", en: "Singapore" },
    currency: { code: "SGD", symbol: "S$", krwPerUnit: 1030, unit: "1싱가포르달러" },
    languages: { ko: "영어·중국어·말레이어·타밀어", en: "English, Mandarin, Malay, Tamil" },
    timezone: { ko: "UTC+8 · 한국보다 1시간 느림", en: "UTC+8 · one hour behind Korea" },
    plug: { shape: "G", volt: "230V" },
    drive: "left",
    bestMonths: [2, 3, 4, 7, 8],
    bestNote: {
      ko: "연중 비슷하지만 2~4월이 상대적으로 건조합니다. 11~1월은 스콜이 잦습니다.",
      en: "Warm all year; February–April is drier, November–January brings more squalls.",
    },
    tagline: { ko: "도시 전체가 정원인 섬", en: "An island that works like a garden" },
    intro: {
      ko: "지하철로 30분이면 어디든 닿고, 도심에 정원과 야경, 다문화 음식이 모여 있습니다. 비행시간이 길어 3박 이상으로 묶고, 주변국과 연결하는 여행이 많습니다.",
      en: "Thirty minutes by metro reaches almost anywhere; gardens, night skyline and a mix of cuisines sit downtown. Combine it with a neighbour for a longer trip.",
    },
    budget: { flight: 620000, lodging: 165000, food: 62000, transport: 15000, activity: 34000 },
    highlights: [
      {
        name: { ko: "마리나베이·가든스바이더베이", en: "Marina Bay & Gardens by the Bay" },
        area: { ko: "다운타운", en: "Downtown" },
        why: { ko: "저녁 8시 슈퍼트리 라이트쇼는 무료입니다.", en: "The Supertree light show around 8pm is free." },
        themes: ["city", "photo", "family"],
      },
      {
        name: { ko: "차이나타운·힐 스트리트", en: "Chinatown & Hill Street" },
        area: { ko: "차이나타운", en: "Chinatown" },
        why: { ko: "호커센터 한 끼가 가장 저렴한 식사입니다.", en: "A hawker centre meal is the cheapest good eating in town." },
        themes: ["food", "history"],
      },
      {
        name: { ko: "센토사", en: "Sentosa" },
        area: { ko: "남부", en: "South" },
        why: { ko: "아이와 함께라면 해변과 테마파크를 하루에 묶을 수 있습니다.", en: "With kids, beach and theme park fit into one day." },
        themes: ["family", "beach"],
      },
      {
        name: { ko: "보타닉 가든", en: "Botanic Gardens" },
        area: { ko: "부킷 티마", en: "Bukit Timah" },
        why: { ko: "새벽부터 열어 아침 산책에 좋습니다. 입장 무료.", en: "Opens early for a morning walk, free entry." },
        themes: ["nature", "family"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "도심 · 정원과 야경", en: "Downtown · gardens and lights" },
        items: [
          { time: "09:00", title: { ko: "보타닉 가든", en: "Botanic Gardens" } },
          { time: "12:30", title: { ko: "라우파사트 호커센터", en: "Lau Pa Sat hawker centre" } },
          { time: "15:00", title: { ko: "가든스바이더베이", en: "Gardens by the Bay" } },
          { time: "20:00", title: { ko: "슈퍼트리 라이트쇼", en: "Supertree light show" } },
        ],
      },
      {
        title: { ko: "문화 지구", en: "Culture districts" },
        items: [
          { time: "10:00", title: { ko: "차이나타운·부다투스 사원", en: "Chinatown & Buddha Tooth temple" } },
          { time: "13:00", title: { ko: "맥스웰 호커센터", en: "Maxwell hawker centre" } },
          { time: "15:30", title: { ko: "리틀인디아", en: "Little India" } },
          { time: "19:00", title: { ko: "클락키 야경", en: "Clarke Quay at night" } },
        ],
      },
      {
        title: { ko: "센토사 · 바다", en: "Sentosa · sea" },
        items: [
          { time: "10:00", title: { ko: "센토사 익스프레스", en: "Sentosa Express" } },
          { time: "11:00", title: { ko: "실로소 비치", en: "Siloso beach" } },
          { time: "14:00", title: { ko: "SEA 아쿠아리움", en: "SEA Aquarium" } },
          { time: "18:30", title: { ko: "해변 일몰", en: "Sunset on the beach" } },
        ],
      },
    ],
    checklist: [
      { id: "sg-arrival", label: { ko: "싱가포르 입국카드(SGAC) 작성", en: "Singapore arrival card (SGAC)" } },
      { id: "sg-adapter", label: { ko: "G형 변환 플러그", en: "Type G plug adapter" } },
      { id: "sg-ezlink", label: { ko: "교통카드 또는 컨택리스 결제", en: "Transit card or contactless payment" } },
    ],
    entry: {
      ko: "한국 여권 소지자는 단기 관광 무비자로 입국할 수 있는 것으로 알려져 있습니다. 입국 전 온라인 입국카드(SG Arrival Card)를 작성해야 하며, 규정은 변경될 수 있습니다.",
      en: "Korean passport holders are generally admitted visa-free for short tourism, with an online SG Arrival Card required before arrival. Rules can change.",
    },
    festivals: ["chingay", "singapore-f1"],
    deals: ["klook-singapore", "agoda-stay", "airalo-esim"],
    photos: ["/blog-images/sg-1.jpg", "/blog-images/sg-2.jpg"],
    strengths: ["city", "food", "family", "shopping"],
  },
  {
    code: "us",
    iso: "US",
    flag: "🇺🇸",
    region: "americas",
    name: { ko: "미국", en: "United States" },
    nameLocal: "United States",
    capital: { ko: "워싱턴 D.C.", en: "Washington, D.C." },
    currency: { code: "USD", symbol: "$", krwPerUnit: 1380, unit: "1달러" },
    languages: { ko: "영어", en: "English" },
    timezone: { ko: "지역별 · 서부는 한국보다 17시간 느림", en: "Varies by region; the west coast is 17 hours behind Korea" },
    plug: { shape: "A·B", volt: "120V" },
    drive: "right",
    bestMonths: [4, 5, 6, 9, 10],
    bestNote: {
      ko: "4~6월과 9~10월이 여행하기 좋습니다. 7~8월은 국립공원이 붐비고, 겨울 북동부는 눈이 많습니다.",
      en: "April–June and September–October sit best. July–August crowds the parks; the northeast snows in winter.",
    },
    tagline: { ko: "도시와 국립공원, 스케일이 다른 나라", en: "Cities and national parks at a different scale" },
    intro: {
      ko: "뉴욕·LA 같은 도시 여행과 그랜드캐니언·옐로스톤 같은 자연 여행은 준비 방식이 다릅니다. 국내선을 최소화하고 한 지역을 깊게 보는 편이 만족도가 높습니다.",
      en: "City trips and national-park trips need different preparation. Fewer domestic flights and one region in depth usually pays off.",
    },
    budget: { flight: 1320000, lodging: 235000, food: 92000, transport: 44000, activity: 38000 },
    highlights: [
      {
        name: { ko: "맨해튼", en: "Manhattan" },
        area: { ko: "뉴욕", en: "New York" },
        why: { ko: "센트럴파크·타임스퀘어·박물관을 지하철로 묶을 수 있습니다.", en: "Central Park, Times Square and the museums connect by subway." },
        themes: ["city", "photo", "shopping"],
      },
      {
        name: { ko: "그랜드캐니언", en: "Grand Canyon" },
        area: { ko: "애리조나", en: "Arizona" },
        why: { ko: "사우스림 일몰이 대표적. 차량이나 투어가 사실상 필수입니다.", en: "South Rim sunset is the classic; a car or tour is effectively required." },
        themes: ["nature", "photo"],
      },
      {
        name: { ko: "샌프란시스코", en: "San Francisco" },
        area: { ko: "캘리포니아", en: "California" },
        why: { ko: "금문교·케이블카·소살리토를 하루에 묶기 좋습니다.", en: "Golden Gate, cable cars and Sausalito fit one day." },
        themes: ["city", "nature"],
      },
      {
        name: { ko: "옐로스톤", en: "Yellowstone" },
        area: { ko: "와이오밍", en: "Wyoming" },
        why: { ko: "간헐천과 야생동물. 숙소는 1년 전부터 예약이 차는 곳이 많습니다.", en: "Geysers and wildlife; lodges often book out a year ahead." },
        themes: ["nature", "family"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "뉴욕 · 맨해튼", en: "New York · Manhattan" },
        items: [
          { time: "09:00", title: { ko: "센트럴파크 산책", en: "Central Park walk" } },
          { time: "12:00", title: { ko: "메트로폴리탄 미술관", en: "The Met" } },
          { time: "16:00", title: { ko: "타임스스퀘어", en: "Times Square" } },
          { time: "19:00", title: { ko: "브로드웨이 또는 재즈바", en: "Broadway or a jazz bar" } },
        ],
      },
      {
        title: { ko: "샌프란시스코", en: "San Francisco" },
        items: [
          { time: "09:30", title: { ko: "금문교 자전거", en: "Golden Gate by bike" } },
          { time: "12:30", title: { ko: "피셔맨스워프", en: "Fisherman's Wharf" } },
          { time: "15:30", title: { ko: "케이블카", en: "Cable car ride" } },
          { time: "18:30", title: { ko: "트윈픽스 일몰", en: "Sunset at Twin Peaks" } },
        ],
      },
      {
        title: { ko: "그랜드캐니언", en: "Grand Canyon" },
        items: [
          { time: "07:00", title: { ko: "사우스림 입구", en: "South Rim entrance" } },
          { time: "09:00", title: { ko: "림 트레일 산책", en: "Rim Trail walk" } },
          { time: "13:00", title: { ko: "디저트 뷰 드라이브", en: "Desert View drive" } },
          { time: "18:00", title: { ko: "일몰 포인트", en: "Sunset point" } },
        ],
      },
    ],
    checklist: [
      { id: "us-esta", label: { ko: "ESTA 신청(출발 72시간 전 권장)", en: "ESTA application (72h+ before)" } },
      { id: "us-tip", label: { ko: "팁 문화 예산(식당 15~20%)", en: "Budget for tipping (15–20%)" } },
      { id: "us-drive", label: { ko: "국제운전면허·렌터카 예약", en: "IDP and rental car booked" } },
      { id: "us-insurance", label: { ko: "여행자 보험(의료비)", en: "Travel insurance with medical cover" } },
    ],
    entry: {
      ko: "비자 면제 프로그램(ESTA)으로 단기 관광이 가능하지만 사전 승인이 필요합니다. 수수료와 유효기간은 미국 국토안보부 공식 안내에서 확인하세요.",
      en: "Short tourism is possible under the Visa Waiver Program with an approved ESTA. Check fees and validity with U.S. official sources.",
    },
    festivals: ["nyc-thanksgiving", "macy-fireworks"],
    deals: ["booking-stay", "skyscanner-flight", "klook-usa", "airalo-esim", "hertz-car"],
    photos: ["/blog-images/us-1.jpg", "/blog-images/us-2.jpg"],
    strengths: ["city", "nature", "shopping", "family"],
  },
  {
    code: "au",
    iso: "AU",
    flag: "🇦🇺",
    region: "oceania",
    name: { ko: "호주", en: "Australia" },
    nameLocal: "Australia",
    capital: { ko: "캔버라", en: "Canberra" },
    currency: { code: "AUD", symbol: "A$", krwPerUnit: 900, unit: "1호주달러" },
    languages: { ko: "영어", en: "English" },
    timezone: { ko: "UTC+10 · 한국보다 1시간 빠름(서머타임 별도)", en: "UTC+10 · one hour ahead of Korea (plus daylight saving)" },
    plug: { shape: "I", volt: "230V" },
    drive: "left",
    bestMonths: [3, 4, 5, 9, 10, 11],
    bestNote: {
      ko: "남반구라 계절이 반대입니다. 3~5월과 9~11월이 온화하고, 12~2월은 더위와 성수기 물가를 감안하세요.",
      en: "Seasons are reversed: March–May and September–November are mild; December–February is hot and peak-priced.",
    },
    tagline: { ko: "비행시간이 길어도 한 번은 가야 하는 곳", en: "A long flight that earns its keep" },
    intro: {
      ko: "시드니·멜버른 도시 여행과 울루루·그레이트오션로드 자연 여행으로 갈립니다. 국토가 넓어 국내선을 한 번 이상 쓰게 되니, 도시 두 곳 정도로 좁히는 것이 현실적입니다.",
      en: "Trips split into Sydney–Melbourne city visits and Uluru or Great Ocean Road drives. The country is huge, so two cities is a realistic scope.",
    },
    budget: { flight: 1080000, lodging: 178000, food: 74000, transport: 28000, activity: 39000 },
    highlights: [
      {
        name: { ko: "시드니 하버", en: "Sydney Harbour" },
        area: { ko: "시드니", en: "Sydney" },
        why: { ko: "오페라하우스·하버브리지·록스를 페리로 연결하면 하루가 됩니다.", en: "Opera House, Harbour Bridge and The Rocks chain together by ferry." },
        themes: ["city", "photo"],
      },
      {
        name: { ko: "그레이트오션로드", en: "Great Ocean Road" },
        area: { ko: "빅토리아", en: "Victoria" },
        why: { ko: "멜버른에서 차로 하루. 12사도 바위는 일몰에 가장 좋습니다.", en: "A day's drive from Melbourne; the Twelve Apostles peak at sunset." },
        themes: ["nature", "photo"],
      },
      {
        name: { ko: "울루루", en: "Uluru" },
        area: { ko: "노던테리토리", en: "Northern Territory" },
        why: { ko: "일출·일몰 색 변화가 핵심. 여름 정오는 매우 뜨겁습니다.", en: "Sunrise and sunset colour shifts are the point; summer midday is brutal." },
        themes: ["nature", "history"],
      },
      {
        name: { ko: "멜버른 골목", en: "Melbourne lanes" },
        area: { ko: "멜버른", en: "Melbourne" },
        why: { ko: "커피와 스트리트 아트, 골목 식당이 도심에 밀집해 있습니다.", en: "Coffee, street art and lane restaurants packed downtown." },
        themes: ["food", "city"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "시드니 · 하버", en: "Sydney · harbour" },
        items: [
          { time: "09:00", title: { ko: "오페라하우스 투어", en: "Opera House tour" } },
          { time: "11:30", title: { ko: "하버브리지 산책", en: "Harbour Bridge walk" } },
          { time: "14:00", title: { ko: "페리로 맨리", en: "Ferry to Manly" } },
          { time: "19:00", title: { ko: "록스 저녁", en: "Dinner in The Rocks" } },
        ],
      },
      {
        title: { ko: "그레이트오션로드", en: "Great Ocean Road" },
        items: [
          { time: "08:00", title: { ko: "멜버른 출발", en: "Leave Melbourne" } },
          { time: "11:00", title: { ko: "토키 서핑 비치", en: "Torquay surf beach" } },
          { time: "15:00", title: { ko: "12사도 바위", en: "Twelve Apostles" } },
          { time: "19:30", title: { ko: "일몰 후 복귀", en: "Return after sunset" } },
        ],
      },
      {
        title: { ko: "멜버른 · 골목", en: "Melbourne · lanes" },
        items: [
          { time: "09:30", title: { ko: "퀸빅토리아 마켓", en: "Queen Victoria Market" } },
          { time: "12:00", title: { ko: "골목 커피", en: "Laneway coffee" } },
          { time: "15:00", title: { ko: "빅토리아 국립미술관", en: "NGV" } },
          { time: "19:00", title: { ko: "세인트킬다 해변", en: "St Kilda beach" } },
        ],
      },
    ],
    checklist: [
      { id: "au-eta", label: { ko: "전자여행허가(ETA) 신청", en: "Electronic Travel Authority (ETA)" } },
      { id: "au-adapter", label: { ko: "I형 변환 플러그", en: "Type I plug adapter" } },
      { id: "au-sun", label: { ko: "강한 자외선 차단제", en: "High-SPF sunscreen" } },
      { id: "au-drive", label: { ko: "렌터카·국제면허", en: "Rental car and IDP" } },
    ],
    entry: {
      ko: "한국 여권 소지자는 전자여행허가(ETA)로 단기 관광이 가능합니다. 신청 방법과 수수료는 호주 정부 공식 안내에서 확인하세요.",
      en: "Korean passport holders can travel for short tourism with an ETA. Check the Australian government's official guidance for method and fee.",
    },
    festivals: ["sydney-vivid", "melbourne-cup"],
    deals: ["booking-stay", "skyscanner-flight", "klook-australia", "hertz-car", "airalo-esim"],
    photos: ["/blog-images/au-1.jpg", "/blog-images/au-2.jpg"],
    strengths: ["nature", "city", "family", "photo"],
  },
  {
    code: "fr",
    iso: "FR",
    flag: "🇫🇷",
    region: "europe",
    name: { ko: "프랑스", en: "France" },
    nameLocal: "France",
    capital: { ko: "파리", en: "Paris" },
    currency: { code: "EUR", symbol: "€", krwPerUnit: 1600, unit: "1유로" },
    languages: { ko: "프랑스어", en: "French" },
    timezone: { ko: "UTC+1 · 한국보다 8시간 느림(서머타임 7시간)", en: "UTC+1 · 8 hours behind Korea (7 in summer)" },
    plug: { shape: "C·E", volt: "230V" },
    drive: "right",
    bestMonths: [4, 5, 6, 9, 10],
    bestNote: {
      ko: "4~6월과 9~10월이 걷기 좋습니다. 7~8월 파리는 관광객이 가장 많고, 8월에는 일부 상점이 문을 닫습니다.",
      en: "April–June and September–October are best for walking. July–August is peak in Paris, and some shops close in August.",
    },
    tagline: { ko: "걷는 속도로 도시가 열리는 곳", en: "A city that opens at walking pace" },
    intro: {
      ko: "파리 한 도시에 박물관·골목·시장이 겹쳐 있고, TGV로 두 시간이면 리옹·스트라스부르, 더 가면 남부 해안까지 이어집니다. 도시 하나를 깊게 보는 방식이 만족도가 높습니다.",
      en: "Paris layers museums, lanes and markets, and two hours on the TGV reaches Lyon or Strasbourg, further still the south coast. Depth over breadth works here.",
    },
    budget: { flight: 1180000, lodging: 195000, food: 84000, transport: 24000, activity: 40000 },
    highlights: [
      {
        name: { ko: "루브르·오르세", en: "Louvre & Orsay" },
        area: { ko: "파리", en: "Paris" },
        why: { ko: "같은 날 두 곳은 무리입니다. 하루에 하나씩, 오전 입장을 권합니다.", en: "Both in one day is too much; one a day, morning entry." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "몽마르트르", en: "Montmartre" },
        area: { ko: "파리 18구", en: "18th, Paris" },
        why: { ko: "사크레쾨르 계단에서 시내가 내려다보입니다. 아침이 한산합니다.", en: "From the Sacré-Cœur steps the city spreads out; mornings are quiet." },
        themes: ["city", "photo"],
      },
      {
        name: { ko: "베르사유", en: "Versailles" },
        area: { ko: "파리 근교", en: "Near Paris" },
        why: { ko: "RER로 40분. 정원까지 보려면 반나절 이상 잡으세요.", en: "40 minutes by RER; give it half a day with the gardens." },
        themes: ["history"],
      },
      {
        name: { ko: "리옹", en: "Lyon" },
        area: { ko: "오베르뉴론알프", en: "Auvergne-Rhône-Alpes" },
        why: { ko: "TGV 두 시간. 음식점 밀도가 높아 미식 여행에 좋습니다.", en: "Two hours by TGV and dense with restaurants." },
        themes: ["food", "city"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "파리 · 센 강 좌안", en: "Paris · left bank" },
        items: [
          { time: "09:00", title: { ko: "오르세 미술관", en: "Musée d'Orsay" } },
          { time: "12:00", title: { ko: "생제르맹 점심", en: "Lunch in Saint-Germain" } },
          { time: "15:00", title: { ko: "뤽상부르 공원", en: "Luxembourg Gardens" } },
          { time: "19:00", title: { ko: "센 강 산책", en: "Seine walk" } },
        ],
      },
      {
        title: { ko: "파리 · 박물관과 골목", en: "Paris · museum and lanes" },
        items: [
          { time: "09:30", title: { ko: "루브르(예약 필수)", en: "Louvre (book ahead)" } },
          { time: "13:30", title: { ko: "팔레루아얄 정원", en: "Palais Royal gardens" } },
          { time: "16:00", title: { ko: "마레 지구", en: "Le Marais" } },
          { time: "20:00", title: { ko: "에펠탑 야경", en: "Eiffel Tower at night" } },
        ],
      },
      {
        title: { ko: "베르사유", en: "Versailles" },
        items: [
          { time: "08:30", title: { ko: "RER C 탑승", en: "RER C out" } },
          { time: "10:00", title: { ko: "궁전 관람", en: "Palace visit" } },
          { time: "13:00", title: { ko: "정원·그랑 트리아농", en: "Gardens and Grand Trianon" } },
          { time: "18:00", title: { ko: "파리 복귀", en: "Back to Paris" } },
        ],
      },
    ],
    checklist: [
      { id: "fr-schengen", label: { ko: "쉥겐 체류 규정 확인", en: "Check Schengen stay rules" } },
      { id: "fr-museum", label: { ko: "박물관 시간 지정 예약", en: "Timed museum tickets" } },
      { id: "fr-adapter", label: { ko: "C/E형 플러그", en: "Type C/E plug" } },
      { id: "fr-pickpocket", label: { ko: "소매치기 대비(가방 앞으로)", en: "Anti-pickpocket habits" } },
    ],
    entry: {
      ko: "쉥겐 협정에 따라 단기 관광은 무비자로 입국할 수 있습니다(180일 중 90일). 입국 심사 대비 숙소·항공 예약 확인서를 준비하세요.",
      en: "Under Schengen rules short tourism is visa-free (90 days in 180). Carry accommodation and flight confirmations for border checks.",
    },
    festivals: ["avignon", "bastille-day", "nice-carnival"],
    deals: ["booking-stay", "skyscanner-flight", "klook-europe", "airalo-esim", "rail-europe"],
    photos: ["/blog-images/fr-1.jpg", "/blog-images/fr-2.jpg"],
    strengths: ["history", "food", "city", "photo"],
  },
  {
    code: "it",
    iso: "IT",
    flag: "🇮🇹",
    region: "europe",
    name: { ko: "이탈리아", en: "Italy" },
    nameLocal: "Italia",
    capital: { ko: "로마", en: "Rome" },
    currency: { code: "EUR", symbol: "€", krwPerUnit: 1600, unit: "1유로" },
    languages: { ko: "이탈리아어", en: "Italian" },
    timezone: { ko: "UTC+1 · 한국보다 8시간 느림(서머타임 7시간)", en: "UTC+1 · 8 hours behind Korea (7 in summer)" },
    plug: { shape: "C·F·L", volt: "230V" },
    drive: "right",
    bestMonths: [4, 5, 6, 9, 10],
    bestNote: {
      ko: "4~6월과 9~10월이 가장 좋습니다. 7~8월은 덥고 관광지가 붐비며, 남부는 더 심합니다.",
      en: "April–June and September–October are ideal; July–August is hot and crowded, the south especially.",
    },
    tagline: { ko: "도시마다 다른 나라 같은 곳", en: "Every city a different country" },
    intro: {
      ko: "로마·피렌체·베네치아는 기차로 이어집니다. 한 도시에 2~3일씩 두고 이동하는 방식이 일반적이며, 미술관·성당·광장이 걸어서 닿는 거리에 모여 있습니다.",
      en: "Rome, Florence and Venice stack along the rail line. Two or three nights per city is standard, with museums, churches and squares within walking distance.",
    },
    budget: { flight: 1120000, lodging: 172000, food: 78000, transport: 21000, activity: 37000 },
    highlights: [
      {
        name: { ko: "콜로세움·포로 로마노", en: "Colosseum & Roman Forum" },
        area: { ko: "로마", en: "Rome" },
        why: { ko: "시간 지정권이 필수. 오전 일찍이 덜 덥습니다.", en: "Timed tickets are essential; mornings are cooler." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "바티칸 박물관", en: "Vatican Museums" },
        area: { ko: "바티칸", en: "Vatican" },
        why: { ko: "최소 반나절. 복장 규정(어깨·무릎)을 지키세요.", en: "Budget half a day; shoulders and knees covered." },
        themes: ["history"],
      },
      {
        name: { ko: "피렌체 두오모", en: "Florence Duomo" },
        area: { ko: "피렌체", en: "Florence" },
        why: { ko: "돔 등반은 예약제. 미켈란젤로 광장에서의 일몰도 함께 보세요.", en: "Dome climb is timed; add sunset from Piazzale Michelangelo." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "베네치아", en: "Venice" },
        area: { ko: "베네토", en: "Veneto" },
        why: { ko: "오전 9시 전 골목이 가장 조용합니다. 당일치기보다 1박을 권합니다.", en: "Before 9am the lanes are calmest; an overnight beats a day trip." },
        themes: ["city", "photo"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "로마 · 고대 도시", en: "Rome · ancient city" },
        items: [
          { time: "08:30", title: { ko: "콜로세움", en: "Colosseum" } },
          { time: "11:30", title: { ko: "포로 로마노", en: "Roman Forum" } },
          { time: "14:00", title: { ko: "판테온·나보나 광장", en: "Pantheon & Piazza Navona" } },
          { time: "19:30", title: { ko: "트라스테베레 저녁", en: "Dinner in Trastevere" } },
        ],
      },
      {
        title: { ko: "피렌체", en: "Florence" },
        items: [
          { time: "09:00", title: { ko: "우피치 미술관", en: "Uffizi" } },
          { time: "12:30", title: { ko: "산로렌초 시장", en: "San Lorenzo market" } },
          { time: "15:00", title: { ko: "두오모 돔", en: "Duomo dome" } },
          { time: "18:30", title: { ko: "미켈란젤로 광장", en: "Piazzale Michelangelo" } },
        ],
      },
      {
        title: { ko: "베네치아", en: "Venice" },
        items: [
          { time: "08:00", title: { ko: "산마르코 광장", en: "Piazza San Marco" } },
          { time: "10:30", title: { ko: "두칼레 궁전", en: "Doge's Palace" } },
          { time: "14:00", title: { ko: "부라노 섬", en: "Burano island" } },
          { time: "18:30", title: { ko: "대운하 곤돌라", en: "Grand Canal gondola" } },
        ],
      },
    ],
    checklist: [
      { id: "it-schengen", label: { ko: "쉥겐 체류 규정 확인", en: "Check Schengen stay rules" } },
      { id: "it-ticket", label: { ko: "콜로세움·바티칸 시간 지정 예약", en: "Timed tickets for Colosseum and Vatican" } },
      { id: "it-dress", label: { ko: "성당 복장(어깨·무릎)", en: "Church-appropriate clothing" } },
      { id: "it-rail", label: { ko: "이탈리아 국철 좌석 예약", en: "Trenitalia seat reservations" } },
    ],
    entry: {
      ko: "쉥겐 협정에 따라 단기 관광은 무비자로 입국할 수 있습니다(180일 중 90일). 숙소 예약 확인서를 준비하면 입국 심사가 수월합니다.",
      en: "Short tourism is visa-free under Schengen (90 days in 180). Accommodation confirmations help at border checks.",
    },
    festivals: ["venice-carnival", "palio-siena"],
    deals: ["booking-stay", "skyscanner-flight", "klook-europe", "rail-europe", "airalo-esim"],
    photos: ["/blog-images/it-1.jpg", "/blog-images/it-2.jpg"],
    strengths: ["history", "food", "city", "photo"],
  },
  {
    code: "es",
    iso: "ES",
    flag: "🇪🇸",
    region: "europe",
    name: { ko: "스페인", en: "Spain" },
    nameLocal: "España",
    capital: { ko: "마드리드", en: "Madrid" },
    currency: { code: "EUR", symbol: "€", krwPerUnit: 1600, unit: "1유로" },
    languages: { ko: "스페인어(지역어 병용)", en: "Spanish (with regional languages)" },
    timezone: { ko: "UTC+1 · 한국보다 8시간 느림(서머타임 7시간)", en: "UTC+1 · 8 hours behind Korea (7 in summer)" },
    plug: { shape: "C·F", volt: "230V" },
    drive: "right",
    bestMonths: [4, 5, 6, 9, 10],
    bestNote: {
      ko: "4~6월과 9~10월이 좋습니다. 7~8월 남부 안달루시아는 40도까지 오르고, 겨울 북부는 비가 많습니다.",
      en: "April–June and September–October work well. July–August in Andalusia hits 40°C; the north is wet in winter.",
    },
    tagline: { ko: "늦은 저녁, 긴 낮", en: "Late dinners, long days" },
    intro: {
      ko: "마드리드·바르셀로나·세비야·그라나다가 고속철로 이어집니다. 식사 시간이 늦고 낮이 길어, 오전 관광·오후 휴식·저녁 산책의 리듬에 맞추면 편합니다.",
      en: "Madrid, Barcelona, Seville and Granada connect by high-speed rail. Meals run late and days are long — sightsee in the morning, rest, walk at night.",
    },
    budget: { flight: 1150000, lodging: 152000, food: 69000, transport: 19000, activity: 34000 },
    highlights: [
      {
        name: { ko: "사그라다 파밀리아", en: "Sagrada Família" },
        area: { ko: "바르셀로나", en: "Barcelona" },
        why: { ko: "시간 지정 예약 필수. 오후 빛이 스테인드글라스를 통과합니다.", en: "Timed entry only; afternoon light pours through the glass." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "알함브라", en: "Alhambra" },
        area: { ko: "그라나다", en: "Granada" },
        why: { ko: "하루 정원까지 보려면 반나절. 매표가 조기 마감됩니다.", en: "Half a day with the gardens; tickets sell out early." },
        themes: ["history", "photo"],
      },
      {
        name: { ko: "세비야", en: "Seville" },
        area: { ko: "안달루시아", en: "Andalusia" },
        why: { ko: "플라사 데 에스파냐와 알카사르, 저녁 플라멩코.", en: "Plaza de España, the Alcázar and flamenco at night." },
        themes: ["history", "festival"],
      },
      {
        name: { ko: "마드리드 미술관 거리", en: "Madrid's museum mile" },
        area: { ko: "마드리드", en: "Madrid" },
        why: { ko: "프라도·레이나 소피아·티센이 걸어서 이어집니다.", en: "Prado, Reina Sofía and Thyssen within a walk." },
        themes: ["history", "city"],
      },
    ],
    daySeeds: [
      {
        title: { ko: "바르셀로나", en: "Barcelona" },
        items: [
          { time: "09:30", title: { ko: "사그라다 파밀리아", en: "Sagrada Família" } },
          { time: "12:00", title: { ko: "그라시아 거리", en: "Gràcia streets" } },
          { time: "16:00", title: { ko: "구엘 공원", en: "Park Güell" } },
          { time: "21:00", title: { ko: "저녁 식사", en: "Late dinner" } },
        ],
      },
      {
        title: { ko: "마드리드", en: "Madrid" },
        items: [
          { time: "10:00", title: { ko: "프라도 미술관", en: "Prado" } },
          { time: "13:30", title: { ko: "산미겔 시장", en: "San Miguel market" } },
          { time: "16:00", title: { ko: "레티로 공원", en: "Retiro Park" } },
          { time: "20:30", title: { ko: "타파스 골목", en: "Tapas crawl" } },
        ],
      },
      {
        title: { ko: "그라나다", en: "Granada" },
        items: [
          { time: "08:30", title: { ko: "알함브라", en: "Alhambra" } },
          { time: "13:00", title: { ko: "알바이신 점심", en: "Lunch in Albaicín" } },
          { time: "16:30", title: { ko: "미라도르 전망", en: "Mirador viewpoint" } },
          { time: "20:00", title: { ko: "플라멩코 공연", en: "Flamenco show" } },
        ],
      },
    ],
    checklist: [
      { id: "es-schengen", label: { ko: "쉥겐 체류 규정 확인", en: "Check Schengen stay rules" } },
      { id: "es-ticket", label: { ko: "알함브라·사그라다 예약", en: "Alhambra and Sagrada tickets" } },
      { id: "es-siesta", label: { ko: "낮 시간·식사 시간 확인", en: "Plan around afternoon closures" } },
    ],
    entry: {
      ko: "쉥겐 협정에 따라 단기 관광은 무비자로 입국할 수 있습니다(180일 중 90일). 여권 유효기간과 체류일을 확인하세요.",
      en: "Short tourism is visa-free under Schengen (90 days in 180). Check passport validity and the length of stay.",
    },
    festivals: ["las-fallas", "feria-sevilla", "san-fermin"],
    deals: ["booking-stay", "skyscanner-flight", "klook-europe", "rail-europe", "airalo-esim"],
    photos: ["/blog-images/es-1.jpg", "/blog-images/es-2.jpg"],
    strengths: ["history", "festival", "food", "city"],
  },
] as const;

export const countryList = countries;
export const countryCodes = countries.map((c) => c.code);

export function getCountry(code: string): Country | undefined {
  return countries.find((c) => c.code === code);
}

export function isCountryCode(code: string): code is CountryCode {
  return countryCodes.includes(code as CountryCode);
}

/** 홈에서 '한국 출발' 기준으로 추천 순위를 매길 때 쓰는 기본 출발지 */
export const defaultOrigin: CountryCode = "kr";
