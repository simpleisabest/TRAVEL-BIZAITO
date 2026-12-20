/**
 * 전국 대표 축제 가이드 데이터 (2027 시즌 · 42곳).
 *
 * - 일정·요금·운영시간·장소·좌표·홈페이지: 한국관광공사 TourAPI 4.0(공공누리 제1유형) 및 주최측 공개 자료.
 * - 실전 안내(교통·주차·편의·우천·주변): 편집부 작성. 변동 가능 정보이므로 방문 전 주최측 공지를 확인해야 한다.
 * - 2027년 일정이 등록·공개된 축제는 datesConfirmed=true, 나머지는 2026년 개최일을 참고로 남긴다(가짜 날짜 금지).
 */

export type FestivalSeason = "spring" | "summer" | "autumn" | "winter";

export type FestivalFaq = { q: string; a: string };

export type FestivalGuide = {
  no: number;
  slug: string;
  name: string;
  nameEn: string;
  region: string;
  regionEn: string;
  season: FestivalSeason;
  seasonKo: string;
  months: string;
  /** 2027년 일정 문구. 미발표 축제는 "2027년 일정 미발표". */
  dates2027: string;
  /** 2027년 일정이 공개·등록되어 있는지 */
  datesConfirmed: boolean;
  /** 2026년 개최 기준 일정(참고용). 2027년 확정 축제는 빈 문자열. */
  lastKnownDates: string;
  startISO: string;
  endISO: string;
  venue: string;
  address: string;
  lat: number;
  lng: number;
  fee: string;
  hours: string;
  organizer: string;
  phone: string;
  homepage: string;
  cover: string;
  qrPng: string;
  qrSvg: string;
  imageCredit: string;
  tagline: string;
  summary: string[];
  highlights: string[];
  programs: string[];
  transit: string;
  parking: string;
  facilities: string;
  rain: string;
  nearby: string;
  faq: FestivalFaq[];
  en: { tagline: string; summary: string };
  source: string;
};

/** 이 파일의 데이터는 편집부가 직접 작성·검수한 값이며, 원문 그대로의 재배포가 아니라 요약·편집한 안내다. */
export const festivalGuides: readonly FestivalGuide[] = [
  {
    "slug": "nonsan-strawberry",
    "name": "논산딸기축제",
    "nameEn": "Nonsan Strawberry Festival",
    "region": "충남 논산",
    "regionEn": "Nonsan, Chungnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 3월 말~4월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 3월 26일(목)~29일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "논산시민가족공원",
    "address": "충청남도 논산시 관촉동",
    "lat": 36.19545,
    "lng": 127.105591,
    "fee": "무료(일부체험 유료)",
    "hours": "10:00~20:00",
    "organizer": "논산시 · 논산문화관광재단",
    "phone": "041-730-2982",
    "homepage": "https://www.nonsan.go.kr/nsfestival/intro.html",
    "cover": "/festivals/img/nonsan-strawberry.jpg",
    "qrPng": "/festivals/qr/nonsan-strawberry.png",
    "qrSvg": "/festivals/qr/nonsan-strawberry.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "전국 딸기 주산지 논산의 달콤한 봄 축제",
    "summary": [
      "전국적인 딸기 주산지 논산에서 매년 봄 논산시민가족공원을 무대로 열리는 특산물 축제입니다. 딸기 시식·판매, 수확 체험, 디저트 만들기와 공연·전시가 어우러집니다.",
      "2026~2027년 문화체육관광부 지정 문화관광축제로, 2027 논산세계딸기산업엑스포를 앞두고 산업 교류 프로그램도 함께 운영됩니다."
    ],
    "highlights": [
      "딸기 시식·직거래 장터",
      "딸기 수확 체험",
      "딸기잼·디저트 만들기",
      "글로벌 거리 퍼레이드·쿠킹 프로그램"
    ],
    "programs": [
      "메인프로그램 : 개막식 및 축하공연, 글로벌 거리 퍼레이드, 딸기테마존 운영(딸기 체험·전시·포토존), 딸기 K-food 쿠킹·시식 프로그램, 2027 논산세계딸기산업엑스포 홍보관 운영, 산업교류존(국내외 바이어 상담 및 산업 전시) 부대프로그램 : 딸기 디저트 경연대회, 지역 예술단체 공연 및 문화예술 무대, 딸기 가공·유통 산업 전시, 글로벌 아트 프로젝트, 딸기…"
    ],
    "transit": "논산역·논산시외버스터미널에서 논산시민가족공원까지 버스나 택시로 이동합니다. 논산역은 KTX 호남선이 정차해 서울에서 접근이 편합니다.",
    "parking": "논산시민가족공원 인근에 주차장이 마련되어 있으나 주말·성수기에는 혼잡할 수 있습니다.",
    "facilities": "행사장 내 화장실·푸드트럭·안내소·농특산물 판매장이 운영됩니다. 일부 체험은 유료이니 현장에서 확인하세요.",
    "rain": "비가 오면 야외 무대와 체험존 일부가 축소될 수 있습니다. 일정 변경은 주최측 공지를 확인하세요.",
    "nearby": "관촉사·탑정호·논산시내 식당가가 가깝고, 딸기 가공품을 기념품으로 사기 좋습니다.",
    "faq": [
      {
        "q": "논산딸기축제는 보통 언제 열리나요?",
        "a": "보통 3월 말에 열립니다. 2026년에는 3월 26일~29일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 입장할 수 있지만 일부 체험은 유료로 운영됩니다."
      }
    ],
    "en": {
      "tagline": "Nonsan Strawberry Festival",
      "summary": "A strawberry festival in Nonsan, one of Korea's major strawberry regions, with tasting, picking experiences and cooking events."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 1
  },
  {
    "slug": "jeju-fire",
    "name": "제주들불축제",
    "nameEn": "Jeju Fire Festival",
    "region": "제주 애월",
    "regionEn": "Aewol, Jeju",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 3월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 3월 9일(월)~14일(토) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "제주시 애월읍 봉성리 새별오름 일대",
    "address": "제주특별자치도 제주시 애월읍 봉성리",
    "lat": 33.366232,
    "lng": 126.357669,
    "fee": "무료(일부 프로그램 유료)",
    "hours": "10:00 ~ 21:00",
    "organizer": "제주시",
    "phone": "064-728-2753",
    "homepage": "https://firefestivaljeju.com/",
    "cover": "/festivals/img/jeju-fire.jpg",
    "qrPng": "/festivals/qr/jeju-fire.png",
    "qrSvg": "/festivals/qr/jeju-fire.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "새별오름을 붉게 밝히는 달집 태우기",
    "summary": [
      "제주시 애월읍 새별오름 일대에서 열리는 제주 대표 봄 축제입니다. 오름에 큰 달집을 만들고 불을 붙여 한 해의 풍요와 안녕을 기원하는 풍습을 이어갑니다.",
      "사전 행사로 소원지 쓰기와 오름도슨트 프로그램이 운영되고, 본 행사에서는 희망달집 태우기, 풍물대행진, 횃불대행진과 축하공연이 이어집니다."
    ],
    "highlights": [
      "새별오름 달집 태우기",
      "희망불씨 채화·횃불대행진",
      "전도 풍물대행진",
      "소원지 쓰기·오름도슨트"
    ],
    "programs": [
      "사전 행사:",
      "(목) - 소원지 쓰고 달기, 상징 달집 함께 만들기, 오름도슨트 프로그램",
      "(토) - 개막일",
      "(금) : 희망불씨 채화, 희망빛 오름, 개막 공식 행사, 희망불씨 안치, 개막선언, 희망달집 태우기, 개막 축하공연 등 - 불의날",
      "(토) : 전도 풍물대행진, 희망불 채화, 희망 메시지 전달, 희망횃불 대행진, 달집 점화, 희망 불놓기, 피날레 공연 등"
    ],
    "transit": "제주시·제주국제공항에서 애월·새별오름 방면 버스나 렌터카·택시로 이동합니다. 행사 시간대에는 임시 셔틀과 교통 통제가 있을 수 있어 주최측 안내를 확인하세요.",
    "parking": "새별오름 주변 임시주차장이 운영되지만 본 행사 시간대에는 매우 혼잡하고 일부 도로가 통제될 수 있습니다.",
    "facilities": "행사장 내 화장실·먹거리 부스·안내소가 마련됩니다. 오름 경사가 있어 편한 신발과 방풍 외투를 준비하세요.",
    "rain": "강풍·우천 시 달집 점화와 불꽃·공연이 중단되거나 일정이 바뀔 수 있습니다. 출발 전 날씨와 주최측 공지를 확인하세요.",
    "nearby": "애월 카페거리·곽지과물해변·한림 방향 관광지가 가깝고, 애월·제주시 숙소가 많습니다. 3월 제주 항공·숙소는 성수기 요금이 적용될 수 있습니다.",
    "faq": [
      {
        "q": "제주들불축제는 보통 언제 열리나요?",
        "a": "보통 3월에 열립니다. 2026년에는 3월 9일~14일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "달집 태우기는 누구나 볼 수 있나요?",
        "a": "누구나 관람할 수 있으며, 일부 사전·체험 프로그램은 신청이 필요할 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Jeju Fire Festival",
      "summary": "Jeju's spring fire festival on Saebyeol Oreum, where a giant moon house is burned with torch parades, drumming and wish paper."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 2
  },
  {
    "slug": "jinhae-gunhangje",
    "name": "진해군항제",
    "nameEn": "Jinhae Gunhangje Cherry Blossom Festival",
    "region": "경남 창원 진해",
    "regionEn": "Jinhae, Changwon, Gyeongnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 3월 말~4월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 3월 27일(금)~4월 5일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "창원시 진해구 일원",
    "address": "경상남도 창원시 진해구 통신동",
    "lat": 35.149423,
    "lng": 128.659655,
    "fee": "무료 (체리블라썸뮤직페스티벌 유료)",
    "hours": "00:00~22:00",
    "organizer": "창원특례시 · (사)이충무공선양군항제위원회",
    "phone": "055-546-4310",
    "homepage": "https://www.jgfestival.or.kr/",
    "cover": "/festivals/img/jinhae-gunhangje.jpg",
    "qrPng": "/festivals/qr/jinhae-gunhangje.png",
    "qrSvg": "/festivals/qr/jinhae-gunhangje.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "36만 그루 왕벚나무가 피는 봄의 군항도시",
    "summary": [
      "1952년 충무공 이순신 장군 동상 추모제에서 출발해 1963년부터 진해군항제로 이어온 대한민국 대표 벚꽃 축제입니다. 진해 일원의 왕벚나무가 일제히 꽃을 터뜨리면 200만 명 이상이 찾습니다.",
      "여좌천·경화역 벚꽃길, 군악의장페스티벌, 이충무공 승전행차, 블랙이글스 에어쇼 등 볼거리가 많습니다. 개화 시기에 맞춰 날짜가 정해지므로 해마다 일정이 달라집니다."
    ],
    "highlights": [
      "여좌천·경화역 벚꽃길",
      "군악의장페스티벌",
      "이충무공 승전행차·추모대제",
      "블랙이글스 에어쇼"
    ],
    "programs": [
      "메인프로그램 : 진해군항제 개막식, 군악의장페스티벌(개막식, 마칭공연), 이충무공 추모대제, 이충무공 승전행차, 블랙이글스 에어쇼, 체리블라썸뮤직페스티벌,진해군항제 가요대전, 군항K-POP댄스경연대회",
      "부대프로그램 : 호국퍼레이드, 프린지공연, 문화예술공연, 군부대개방행사, 여좌천별빛축제, 팝업스토어, 진해루 멀티미디어 불꽃쇼, 진해해변공원 감성포차 등",
      "소비자 참여 프로그램 : 진해군항제 가요대전, 군항 K-pop 댄스경연대회, 군항AI영상 공모전, 블라썸심포니, 진해 벚꽃 펀 나이트 워크, 군항나이트페스타",
      "기타 내용 : 군항브랜드페어, 군항빌리지, 전국해동검도대회 등"
    ],
    "transit": "진해역·창원중앙역(KTX)에서 진해 방면 버스나 택시로 이동합니다. 축제 기간 진해 일대는 교통 통제와 정체가 심하므로 대중교통을 권합니다.",
    "parking": "행사장 주변 주차 공간이 턱없이 부족하고 일부 구간은 차량 통제됩니다. 차를 가져가려면 멀리 세우고 도보·버스로 이동할 계획을 세우세요.",
    "facilities": "중원로터리·진해루·여좌천 주변에 안내소·화장실·먹거리 부스가 마련됩니다. 꽃길 산책이 많아 편한 신발이 필수입니다.",
    "rain": "비·바람이 오면 꽃잎이 일찍 떨어지고 개화 기간이 짧아질 수 있습니다. 개화 현황과 공연·에어쇼 운영 여부는 주최측 공지를 확인하세요.",
    "nearby": "진해 시내 해산물·조개구이 식당과 중원로터리 카페가 많고, 창원·마산 방향 숙소가 가깝습니다. 벚꽃 성수기 숙소는 몇 달 전부터 예약이 차는 곳이 많습니다.",
    "faq": [
      {
        "q": "진해군항제는 보통 언제 열리나요?",
        "a": "보통 3월 말부터 4월 초까지 열립니다. 2026년에는 3월 27일~4월 5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "주차는 어떻게 하나요?",
        "a": "축제 기간 진해 일원은 교통 통제와 만차가 심해 주차가 어렵습니다. 창원·마산에서 버스·기차로 이동하는 편이 낫습니다."
      }
    ],
    "en": {
      "tagline": "Jinhae Gunhangje Cherry Blossom Festival",
      "summary": "Korea's most famous cherry blossom festival in Jinhae, Changwon, with 360,000 cherry trees, military band parades and air shows."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 3
  },
  {
    "slug": "gangneung-gyeongpo-cherry",
    "name": "강릉 경포벚꽃축제",
    "nameEn": "Gangneung Gyeongpo Cherry Blossom Festival",
    "region": "강원 강릉",
    "regionEn": "Gangneung, Gangwon",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 4일(토)~11일(토) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "경포 습지광장",
    "address": "강원특별자치도 강릉시 경포로 365",
    "lat": 37.7942610311229,
    "lng": 128.895500767487,
    "fee": "무료",
    "hours": "평일 13:00~18:00(주말 11:00~18:00 *벚꽃길은 상시 개방)",
    "organizer": "강릉시",
    "phone": "033-640-5130",
    "homepage": "https://visitgangneung.net/",
    "cover": "/festivals/img/gangneung-gyeongpo-cherry.jpg",
    "qrPng": "/festivals/qr/gangneung-gyeongpo-cherry.png",
    "qrSvg": "/festivals/qr/gangneung-gyeongpo-cherry.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "경포호를 따라 이어지는 벚꽃길과 밤 조명",
    "summary": [
      "경포호를 둘러싼 벚꽃길을 드라이브하고 걸으며 즐기는 강릉의 대표 봄 축제입니다. 1993년부터 이어져 매년 25만 명 넘게 찾습니다.",
      "주 행사장인 경포 습지광장에서 체험 프로그램, 벚꽃 가요제, 벚꽃 운동회, 피크닉이 열리고 저녁에는 경포 전역이 조명으로 물듭니다. 벚꽃길 자체는 상시 개방됩니다."
    ],
    "highlights": [
      "경포호 벚꽃 산책길",
      "벚꽃 라이트닝 터널",
      "벚꽃 버스킹·가요제",
      "벚꽃 피크닉·체험존"
    ],
    "programs": [
      "메인프로그램 : 벚꽃 산책길, 벚꽃 라이트닝 터널",
      "무대프로그램: 벚꽃 버스킹, 벚꽃 운동회",
      "부대프로그램: 벚꽃 피크닉, 체험 프로그램, 이벤트(벚꽃 도둑을 잡아라!), 벚꽃소원월, 벚꽃가요제 주차 안내: 삼일기념탑주차장(경포로 330), 경포대주차장(강릉시 저동 126-1), 참소리박물관 주차장(경포로 393), 경포번영회 주차장(경포로475번길 5)"
    ],
    "transit": "강릉역·강릉고속버스터미널에서 경포 방면 시내버스로 이동합니다. 벚꽃길 주변은 차량 정체가 심하므로 대중교통이나 자전거·도보를 권합니다.",
    "parking": "삼일기념탑주차장, 경포대주차장, 참소리박물관 주차장, 경포번영회 주차장 등이 있습니다(TourAPI 안내 기준). 주말에는 조기 만차될 수 있습니다.",
    "facilities": "경포 습지광장 주변에 안내소·화장실·먹거리 부스가 있고, 경포해변·커피거리 등 편의시설이 가깝습니다.",
    "rain": "강풍이 불면 벚꽃이 빨리 떨어지고 야간 조명·무대 프로그램이 변경될 수 있습니다. 개화 현황과 일정은 주최측 공지를 확인하세요.",
    "nearby": "경포해변과 안목해변 커피거리, 초당순두부마을이 가깝고 경포호 주변 호텔·리조트 숙소가 많습니다. 봄 주말 숙소는 미리 예약하세요.",
    "faq": [
      {
        "q": "강릉 경포벚꽃축제는 보통 언제 열리나요?",
        "a": "보통 4월 첫째·둘째 주에 열립니다. 2026년에는 4월 4일~11일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "벚꽃길은 축제 기간에만 갈 수 있나요?",
        "a": "경포호 벚꽃길은 상시 개방되며, 축제 프로그램은 경포 습지광장을 중심으로 운영됩니다."
      }
    ],
    "en": {
      "tagline": "Gangneung Gyeongpo Cherry Blossom Festival",
      "summary": "A cherry blossom festival around Gyeongpo Lake in Gangneung, with cherry-blossom walking paths, night lights and lakeside performances."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 4
  },
  {
    "slug": "gyeongju-daereungwon",
    "name": "경주 대릉원돌담길 축제",
    "nameEn": "Gyeongju Daereungwon Stone Wall Path Festival",
    "region": "경북 경주",
    "regionEn": "Gyeongju, Gyeongbuk",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 3일(금)~5일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "경주 대릉원돌담길",
    "address": "경상북도 경주시 황남동",
    "lat": 35.840154,
    "lng": 129.213294,
    "fee": "무료",
    "hours": "13:00 ~ 22:00",
    "organizer": "경주시 · (재)경주문화재단",
    "phone": "054-776-5267",
    "homepage": "https://garts.kr/index.do?menuId=00000238#tab1l",
    "cover": "/festivals/img/gyeongju-daereungwon.jpg",
    "qrPng": "/festivals/qr/gyeongju-daereungwon.png",
    "qrSvg": "/festivals/qr/gyeongju-daereungwon.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "대릉원 돌담길 벚꽃 아래에서 즐기는 공연과 야간 조명",
    "summary": [
      "벚꽃 개화 시기에 맞춰 경주 대릉원 돌담길 일원에서 열리는 봄 축제입니다. 축제 기간 돌담길 구간이 전면 차 없는 거리로 운영되어 안전하게 벚꽃을 즐길 수 있습니다.",
      "거리예술 공연 '벚꽃거리예술로', 밤에 벚꽃 터널을 밝히는 '벚꽃라이트', 푸드트럭이 모인 '돌담길 레스토랑', 아이를 위한 '도로 위 놀이터'가 열립니다."
    ],
    "highlights": [
      "대릉원 돌담길 벚꽃 산책",
      "벚꽃거리예술로 공연",
      "벚꽃라이트 야간 조명(20~22시)",
      "도로 위 놀이터·돌담길 레스토랑"
    ],
    "programs": [
      "공연 프로그램 - 벚꽃거리예술路 / 13:00 ~ 20:00 버블, 서커스 등 눈길을 사로잡을 거리예술 공연 - 벚꽃라이트 / 20:00 ~ 22:00 조명, 레이저로 둘러쌓인 신비로운 공간",
      "ESG 프로그램 - 도로 위 놀이터 / 13:00 ~ 18:00 아이와 어른이 함께 즐기는 감성적 체험 놀이터 - 친환경 \"함께해 봄\" / 13:00 ~ 18:00 지역 업사이클링 공방과 함께하는 친환경 무료 체험",
      "상생협력 - 돌담길 레스토랑 / 13:00 ~ 22:00 벚꽃 아래 즐겨보는 낭만 레스토랑, 푸드트럭의 맛있는 음식들이 가득! - 돌담길 마켓 / 13:00 ~ 20:00 감성 가득 수공예품 가득, 개성 넘치는 플리마켓",
      "이벤트 - 경주를 \"담아봄\"(무료사진인화) : 벚꽃과 함께 남겨보는 인생사진! - 경주를 \"남겨봄\"(포토존) : 축제장 곳곳 아기자기한 포토존이 가득! - 경주를 \"봄봄봄\"(경주벚꽃엽서) : 경주 외곽 벚꽃 명소로 만든 엽서 이벤트! - 경주를 \"그려봄\"(나만의 인형 만들기) : 고마저씨와 함께하는 나만의 인형 만들기! 사연과 함께 그림을 그리면, 추첨을 통해 인형으로 발송"
    ],
    "transit": "경주역·경주시외버스터미널에서 대릉원 방향 버스나 택시로 이동합니다. 행사 기간 돌담길은 차량 통제되므로 도보 동선을 미리 정하세요.",
    "parking": "대릉원·황남동 주변 주차장이 있지만 벚꽃 성수기에는 만차가 잦습니다. 경주역·터미널에 차를 두고 도보·대중교통으로 이동하는 방법도 좋습니다.",
    "facilities": "행사장 내 안내소·화장실·푸드트럭이 운영됩니다. 야간 조명 시간대에는 기온이 내려가므로 겉옷을 준비하세요.",
    "rain": "비가 오면 거리 공연과 야간 조명 연출이 축소될 수 있습니다. 개화 시기와 공연 일정은 주최측 공지를 확인하세요.",
    "nearby": "황리단길·첨성대·동궁과 월지 등 경주 대표 명소가 도보 거리이고, 황리단길에 카페·식당·한옥 숙소가 모여 있습니다.",
    "faq": [
      {
        "q": "경주 대릉원돌담길 축제는 보통 언제 열리나요?",
        "a": "벚꽃 개화 시기에 맞춰 보통 4월 첫째 주에 열립니다. 2026년에는 4월 3일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "야간에도 관람할 수 있나요?",
        "a": "네, 20시~22시에 벚꽃라이트 조명 연출이 진행됩니다. 운영 시간은 방문 전 공지로 확인하세요."
      }
    ],
    "en": {
      "tagline": "Gyeongju Daereungwon Stone Wall Path Festival",
      "summary": "A spring cherry blossom festival on the stone-wall path around Gyeongju's Daereungwon royal tombs, with street art and night lights."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 5
  },
  {
    "slug": "goyang-flower",
    "name": "고양국제꽃박람회",
    "nameEn": "Goyang International Flower Festival",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월 말~5월 중순",
    "dates2027": "2027년 일정 미발표 (보통 4월 말~5월 중순)",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 24일~5월 10일 (17일간)",
    "startISO": "",
    "endISO": "",
    "venue": "일산호수공원 일원 (고양꽃전시관)",
    "address": "경기도 고양시 일산동구 호수로 595",
    "lat": 37.65379,
    "lng": 126.76866,
    "fee": "유료 (2026년 기준 일반권 15,000원 · 우대권 12,000원 · 고양시민·대중교통 이용객 등 현장 3,000원 할인)",
    "hours": "09:00~19:00 (입장 마감 17:30)",
    "organizer": "고양특례시 · (재)고양국제박람회재단",
    "phone": "031-908-7750",
    "homepage": "https://flower.or.kr/",
    "cover": "/festivals/img/goyang-flower.jpg",
    "qrPng": "/festivals/qr/goyang-flower.png",
    "qrSvg": "/festivals/qr/goyang-flower.svg",
    "imageCredit": "Korea.net / Korean Culture and Information Service · CC BY-SA 2.0, Wikimedia Commons",
    "tagline": "일산호수공원 25만㎡에 펼쳐진 봄꽃의 향연",
    "summary": [
      "일산호수공원 25만㎡를 화려한 봄꽃으로 채우는 국내 최대 규모의 종합 화훼 박람회입니다. 1997년 처음 시작해 야외 정원, 실내 화훼 전시, 공연과 플라워마켓이 함께 열립니다.",
      "2026년에는 '꽃, 시간을 물들이다'를 주제로 시간여행자의 정원 등 테마 정원과 글로벌 화예작가전이 선보였습니다. 반려동물은 동반 입장이 불가하고 안내견만 가능합니다."
    ],
    "highlights": [
      "일산호수공원 야외 정원과 실내 화훼전시",
      "테마 정원 '시간여행자의 정원'",
      "글로벌 화예작가전·신품종 전시",
      "고양 플라워마켓·수변 무대 공연"
    ],
    "programs": [
      "야외 화훼전시·테마 정원",
      "실내 화훼교류관·글로벌 화예작가전",
      "수변·버스킹·장밋빛 무대 공연",
      "고양 플라워마켓·체험 프로그램"
    ],
    "transit": "3호선 정발산역 1·2번 출구 또는 GTX-A 킨텍스역 2번 출구에서 도보 이동이 가능합니다. 행사 기간 원마운트 앞 정류장과 임시주차장(까치주차장)에서 무료 셔틀버스를 운행했습니다(2026년 기준).",
    "parking": "호수공원 주변 주차장은 축제 기간 매우 혼잡하며 임시주차장(까치주차장)과 셔틀버스가 운영됩니다. 최신 주차·셔틀 정보는 주최측 공지 확인이 필요합니다.",
    "facilities": "호수공원 내 유모차·휠체어 대여, 수유실, 화장실, 음식·꽃 판매 부스가 마련됩니다. 반려동물은 동반 입장이 불가합니다(안내견 제외).",
    "rain": "야외 정원은 우천 시에도 대체로 관람할 수 있으나 실내 전시·공연 일정이 조정될 수 있습니다. 우산·우비를 준비하세요.",
    "nearby": "일산호수공원 인근에 원마운트·아쿠아플라넷·킨텍스가 있고, 정발산역·라페스타·웨스턴돔 상권에 식당이 모여 있습니다.",
    "faq": [
      {
        "q": "고양국제꽃박람회는 보통 언제 열리나요?",
        "a": "보통 4월 말부터 5월 중순까지 열립니다. 2026년에는 4월 24일~5월 10일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "2026년 기준 일반권 15,000원, 우대권 12,000원이었으며 고양시민·대중교통 이용객 등에게는 현장 3,000원 할인이 적용되었습니다. 2027년 요금은 변경될 수 있습니다."
      },
      {
        "q": "주차는 어떻게 하나요?",
        "a": "호수공원 주변 주차장은 혼잡하며 임시주차장과 셔틀버스가 운영되었습니다. 정발산역·킨텍스역에서 도보로 오는 편이 가장 편합니다."
      }
    ],
    "en": {
      "tagline": "Goyang International Flower Festival",
      "summary": "Korea's largest international flower festival at Ilsan Lake Park in Goyang, with themed gardens, indoor floral exhibitions and a flower market."
    },
    "source": "각 주최측·지자체 공개 자료 및 한국관광공사 대한민국 구석구석 (2026-12-21 확인)",
    "no": 6
  },
  {
    "slug": "gochang-barley",
    "name": "고창청보리밭 축제",
    "nameEn": "Gochang Green Barley Field Festival",
    "region": "전북 고창",
    "regionEn": "Gochang, Jeonbuk",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월 중순~5월 중순",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 18일(토)~5월 10일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "고창군 공음면 학원농장 일원",
    "address": "전북특별자치도 고창군 공음면 학원농장길 150",
    "lat": 35.3753770717,
    "lng": 126.5432800594,
    "fee": "부분유료(주차요금 1만원, 지역화폐로 전액 환급, 보리밭 사잇길 체험료 3,000원)",
    "hours": "09:00~18:00",
    "organizer": "고창군 · 고창청보리밭축제추진위원회",
    "phone": "063-562-9897",
    "homepage": "https://www.gochang.go.kr/tour/",
    "cover": "/festivals/img/gochang-barley.jpg",
    "qrPng": "/festivals/qr/gochang-barley.png",
    "qrSvg": "/festivals/qr/gochang-barley.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "77만㎡ 청보리밭이 펼쳐진 초록 물결",
    "summary": [
      "고창군 공음면 학원농장 일원 약 77만㎡ 땅에 펼쳐진 청보리밭을 무대로 열리는 풍경 농업 축제입니다. 2004년 시작 이후 해마다 30만 명 안팎이 찾습니다.",
      "보리밭 사잇길 산책과 농악 거리공연, 버스킹, 보물찾기 이벤트가 진행됩니다. 보리가 가장 아름다운 4월 중순에서 5월 중순까지가 청보리 철입니다."
    ],
    "highlights": [
      "학원농장 청보리밭 사잇길",
      "보리밭 농악 거리공연·버스킹",
      "유네스코 보물 찾기 이벤트",
      "농특산물·보리 음식"
    ],
    "programs": [
      "개막행사 : 식전공연, 축하공연 등",
      "문화공연 : 보리밭 농악 거리공연, 보리밭 사잇길 버스킹 공연 등",
      "이벤트 행사 : 유네스코 지정 7개 \"보물을 찾아라\", SNS 홍보 이벤트 등"
    ],
    "transit": "고창고인돌·운곡습지 등 관광지와 거리가 있어 렌터카·차량 이동이 편합니다. 고창버스터미널에서 공음 방면 버스가 있지만 배차를 확인하세요.",
    "parking": "주차요금 1만 원이 지역화폐로 전액 환급되는 방식이 운영되었습니다(2026년 안내 기준). 청보리밭 사잇길 체험료는 별도(3,000원)였습니다.",
    "facilities": "학원농장 일대에 화장실·먹거리장터·포토존이 마련됩니다. 보리밭 사이 도랑과 흙길이 미끄러울 수 있어 편한 신발이 좋습니다.",
    "rain": "비·바람이 오면 보리가 쓰러질 수 있고 사잇길 일부가 통제될 수 있습니다. 보리 생육 상태와 운영 여부는 주최측 공지를 확인하세요.",
    "nearby": "고창읍성·고인돌유적·선운산이 가깝고, 고창읍내 식당과 한옥 숙소·펜션이 있습니다. 복분자·수박 등 고창 특산물도 함께 둘러보세요.",
    "faq": [
      {
        "q": "고창청보리밭 축제는 보통 언제 열리나요?",
        "a": "보통 4월 중순부터 5월 중순까지 열립니다. 2026년에는 4월 18일~5월 10일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "주차요금이 있나요?",
        "a": "2026년 기준 주차요금 1만 원이 지역화폐로 전액 환급되었고, 보리밭 사잇길 체험료는 3,000원이었습니다. 다음 해 운영 방식은 달라질 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Gochang Green Barley Field Festival",
      "summary": "A landscape festival set in 770,000 square metres of green barley fields at Hakwon Farm in Gochang, from mid-April to mid-May."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 7
  },
  {
    "slug": "seogwipo-canola",
    "name": "서귀포유채꽃축제",
    "nameEn": "Seogwipo Canola Flower Festival",
    "region": "제주 서귀포",
    "regionEn": "Seogwipo, Jeju",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 3월 말~4월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 4일(토)~5일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "표선면 가시리 조랑말체험공원 일대",
    "address": "제주특별자치도 서귀포시 표선면 녹산로 381-17",
    "lat": 33.383447982174964,
    "lng": 126.73565604485313,
    "fee": "무료",
    "hours": "10:00 ~ 20:00",
    "organizer": "서귀포시 · 서귀포유채꽃축제조직위원회",
    "phone": "064-760-3942",
    "homepage": "https://www.sgpcanola.com/",
    "cover": "/festivals/img/seogwipo-canola.jpg",
    "qrPng": "/festivals/qr/seogwipo-canola.png",
    "qrSvg": "/festivals/qr/seogwipo-canola.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "녹산로 유채꽃밭에서 만나는 제주의 봄",
    "summary": [
      "서귀포시 표선면 가시리 녹산로 일대에서 열리는 유채꽃 축제입니다. 10만㎡ 규모의 노란 유채꽃밭과 유채꽃길을 걸으며 제주 봄 풍경을 즐길 수 있습니다.",
      "축제 기간에는 유채꽃을 주제로 한 체험 프로그램, 버스킹·공연, 플리마켓 등이 함께 운영되기도 합니다. 프로그램은 해마다 달라질 수 있습니다."
    ],
    "highlights": [
      "가시리 10만㎡ 유채꽃밭",
      "녹산로 유채꽃길 산책",
      "유채꽃 체험·버스킹",
      "조랑말체험공원 일대"
    ],
    "programs": [
      "메인프로그램:야간개장, 러닝프로그램",
      "부대프로그램: 원데이 클래스, 마을 특화 프로그램, 버스킹 공연 등"
    ],
    "transit": "제주시·서귀포시에서 표선·가시리 방면 버스나 렌터카로 이동합니다. 대중교통 배차 간격이 길 수 있어 왕복 시간을 미리 확인하세요.",
    "parking": "행사장 주변 주차장이 운영되지만 주말에는 혼잡합니다. 가급적 오전에 도착하거나 대중교통을 이용하세요.",
    "facilities": "조랑말체험공원 일대에 화장실·안내소·먹거리 부스가 마련됩니다. 유채꽃밭 도랑에 빠지지 않도록 길 안내를 따라 주세요.",
    "rain": "바람이 강하고 비가 오면 한라산 방향 산들바람에 체감온도가 낮습니다. 개화 시기와 프로그램은 주최측 공지를 확인하세요.",
    "nearby": "표선해수욕장·성산일출봉·제주민속촌이 가깝고, 표선리·성산 방면 숙소와 식당이 많습니다.",
    "faq": [
      {
        "q": "서귀포유채꽃축제는 보통 언제 열리나요?",
        "a": "보통 3월 말~4월 초에 열립니다. 2026년에는 4월 4일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 즐길 수 있습니다. 일부 체험 프로그램은 유료일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Seogwipo Canola Flower Festival",
      "summary": "A spring canola flower festival in Gasi-ri, Seogwipo, where 100,000 square metres of yellow canola fields line the Noksan-ro road."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 8
  },
  {
    "slug": "yeouido-spring-flower",
    "name": "영등포 여의도 봄꽃축제",
    "nameEn": "Yeouido Spring Flower Festival",
    "region": "서울 영등포",
    "regionEn": "Yeongdeungpo, Seoul",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 3일(금)~7일(화) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "여의서로 윤중로 벚꽃길",
    "address": "서울 영등포구 여의서로",
    "lat": 37.532051,
    "lng": 126.922645,
    "fee": "무료",
    "hours": "11:30~21:30",
    "organizer": "영등포구, 영등포문화재단",
    "phone": "02-2670-3128",
    "homepage": "https://www.ydpcf.or.kr/festival/",
    "cover": "/festivals/img/yeouido-spring-flower.jpg",
    "qrPng": "/festivals/qr/yeouido-spring-flower.png",
    "qrSvg": "/festivals/qr/yeouido-spring-flower.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "여의서로 벚꽃길과 한강을 걷는 서울의 봄",
    "summary": [
      "2005년부터 이어온 영등포 여의도 봄꽃축제는 여의서로 벚꽃길과 한강공원 일대에서 열리는 서울 대표 봄 축제입니다. 약 1,886그루의 벚나무와 진달래·개나리·철쭉 등 봄꽃이 여의도를 채웁니다.",
      "벚꽃길을 따라 거리예술 공연, 봄꽃스테이지, 아트큐브 전시, 미식정원과 포토존이 이어집니다. 무료로 즐길 수 있습니다."
    ],
    "highlights": [
      "여의서로 벚꽃길 산책",
      "봄꽃스테이지 공연·거리예술",
      "미식정원·봄꽃길 카페",
      "아트큐브 전시·포토존"
    ],
    "programs": [
      "공연 : 개막 퍼레이드(꽃길걷기), 봄꽃스테이지, 거리예술공연, 디제잉(DJ-ing), 영화상영",
      "전시 : 아트큐브 전시(기획전시, 공모전시, 지역작가전시)",
      "체험 : 상설체험, 주말 체험, 협찬사 체험",
      "F&B : 더 현대와 함께하는 미식정원, 봄꽃길 카페",
      "포토존 : 시민정원사가 꾸민 팝업가든, 협찬사 포토존"
    ],
    "transit": "지하철 5호선 여의나루역, 9호선 국회의사당역이 가깝습니다. 축제 기간 윤중로 일부 구간은 차량 통제되므로 지하철을 권합니다.",
    "parking": "여의도 주변 공영주차장은 평소에도 붐비고 축제 기간에는 통제와 정체가 심합니다. 차량보다 대중교통이 훨씬 편합니다.",
    "facilities": "한강공원 화장실·편의점·카페와 행사장 안내소가 있습니다. 꽃길이 길어 편한 신발과 돗자리를 챙기면 좋습니다.",
    "rain": "비가 오면 꽃잎이 일찍 떨어지고 무대·거리 공연이 취소될 수 있습니다. 개화 현황과 우천 시 운영 변경은 주최측 공지를 확인하세요.",
    "nearby": "여의도 한강공원과 더현대 서울, 여의도 상권 식당이 가깝습니다. 봄꽃 주말에는 한강 주변 인파가 많아 식당 대기 시간이 길어질 수 있습니다.",
    "faq": [
      {
        "q": "여의도 봄꽃축제는 보통 언제 열리나요?",
        "a": "보통 4월 첫째 주에 열립니다. 2026년에는 4월 3일~7일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "벚꽃길은 언제든 걸을 수 있나요?",
        "a": "축제 기간 여의서로 벚꽃길과 주변 구간은 보행자 중심으로 운영되며, 상시 개방 구간과 통제 구간은 현장 안내를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Yeouido Spring Flower Festival",
      "summary": "Seoul's riverside cherry blossom festival along Yeouiseo-ro on Yeouido, with street performances, food zones and photo spots every April."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 9
  },
  {
    "slug": "icheon-ceramic",
    "name": "이천도자기축제",
    "nameEn": "Icheon Ceramic Festival",
    "region": "경기 이천",
    "regionEn": "Icheon, Gyeonggi",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월 말~5월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 24일(금)~5월 5일(화) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "이천도자예술마을, 사기막골 도예촌",
    "address": "경기도 이천시 신둔면 도자예술로5번길 109",
    "lat": 37.2930976680779,
    "lng": 127.385684947776,
    "fee": "무료",
    "hours": "10:00~18:00",
    "organizer": "이천시·이천문화재단 · 이천시도자기축제추진위원회",
    "phone": "031-645-3683",
    "homepage": "https://www.icheon.go.kr/icheonceramic/main.do",
    "cover": "/festivals/img/icheon-ceramic.jpg",
    "qrPng": "/festivals/qr/icheon-ceramic.png",
    "qrSvg": "/festivals/qr/icheon-ceramic.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "도예공방 240곳이 문을 여는 이천 도자의 봄",
    "summary": [
      "이천도자예술마을과 사기막골 도예촌 일원에서 열리는 도자문화 축제로 올해 40회를 맞습니다. 전통 도자기부터 현대적인 디자인 작품까지 전시·판매됩니다.",
      "물레 체험, 도자기 컵 만들기, 대형 도자기 소원 글쓰기 등 체험 프로그램과 명장 작품전, 노천소성 시연이 함께 진행됩니다. 입장은 무료입니다."
    ],
    "highlights": [
      "명장 작품전·도예공방 240곳 판매",
      "물레 체험·도자기 컵 만들기",
      "대형 도자기 소원 글쓰기",
      "노천소성·사찰음식 시연"
    ],
    "programs": [
      "메인프로그램 : 전시(명장작품전시,현대작가공모전,특별전,외국작가 초청 전시 및 시연, 한국세라믹기술원전), 판매(240여개의 도예공방 참여 도자기 전시 및 판매),체험(물레체험, 도자기 컵 만들기, 대형도자기 소원글 쓰기, 도자기 놀이마당 등)",
      "부대프로그램 : 이벤트( 명장워크숍, 대형도자기 제작, 노천소성 도자기 만들기, 명품 도자 소성작품 경매 등), 사찰음식 시연·시식·체험",
      "소비자 참여 프로그램 : 흥미진진 놀이체험(캐리커처,페이스페인팅, 막걸리 칵테일 제조, 목공,가죽공예 등 다양한 체험"
    ],
    "transit": "이천역·이천버스터미널에서 신둔면 도자예술마을 방면 버스나 택시로 이동합니다. 서울에서 이천역·종합터미널까지 시외버스·열차로 접근할 수 있습니다.",
    "parking": "이천도자예술마을 주변 주차장이 마련되어 있으나 축제 기간 주말에는 차량이 몰릴 수 있습니다.",
    "facilities": "마을 내 화장실·안내소·도예공방 체험장·식당가가 있습니다. 도자기를 구매하면 파손 방지를 위한 포장을 챙기세요.",
    "rain": "비가 오면 야외 노천소성과 무대 행사가 조정될 수 있습니다. 일부 체험은 실내에서 운영되므로 현장 안내를 확인하세요.",
    "nearby": "이천도자기테마파크·설봉공원·이천쌀밥거리와 온천이 가깝고, 이천시내 호텔·숙소를 이용할 수 있습니다.",
    "faq": [
      {
        "q": "이천도자기축제는 보통 언제 열리나요?",
        "a": "보통 4월 말부터 5월 초까지 열립니다. 2026년에는 4월 24일~5월 5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "물레 체험은 현장에서 할 수 있나요?",
        "a": "현장 참여와 사전 예약이 함께 운영됩니다. 주말에는 대기 시간이 길 수 있으니 주최측 공지에서 방법을 확인하세요."
      }
    ],
    "en": {
      "tagline": "Icheon Ceramic Festival",
      "summary": "A ceramics festival in Icheon's Dodam art village, with 240 kilns selling works, wheel-throwing experiences and master exhibitions."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 10
  },
  {
    "slug": "taean-tulip",
    "name": "태안 세계튤립꽃박람회",
    "nameEn": "Taean World Tulip Flower Exhibition",
    "region": "충남 태안",
    "regionEn": "Taean, Chungnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월 초~5월 초",
    "dates2027": "2027년 4월 초 개막 예정 (정확한 기간 미발표)",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 1일~5월 6일",
    "startISO": "",
    "endISO": "",
    "venue": "네이처월드 (마검포 일원)",
    "address": "충청남도 태안군 남면 마검포길 200",
    "lat": 36.61642,
    "lng": 126.30095,
    "fee": "유료 (2026년 기준 성인 14,000원 · 청소년 11,000원 · 경로 12,000원)",
    "hours": "09:30~17:00 (빛축제 18:30~21:30)",
    "organizer": "태안꽃박람회추진위원회 · (주)네이처농업회사법인",
    "phone": "041-674-8899",
    "homepage": "https://www.koreaflowerpark.com/",
    "cover": "/festivals/img/taean-tulip.jpg",
    "qrPng": "/festivals/qr/taean-tulip.png",
    "qrSvg": "/festivals/qr/taean-tulip.svg",
    "imageCredit": "Korea.net / Korean Culture and Information Service (KOCIS) · Public Domain, Wikimedia Commons",
    "tagline": "세계 5대 튤립축제, 마검포 꽃밭에서",
    "summary": [
      "충남 태안군 남면 마검포 일원 네이처월드에서 열리는 대규모 튤립꽃박람회입니다. 2026년부터 기존 꽃지해수욕장 일원에서 장소를 옮겨 더 넓은 공간에서 열렸습니다.",
      "베르사유 궁전 정원을 모티브로 한 튤립 정원과 대형 조형물, 야간 태안 빛축제가 함께 운영됩니다. 개화 상태에 따라 일정이 바뀔 수 있고, 부지가 넓어 편한 신발과 모자가 준비에 도움이 됩니다."
    ],
    "highlights": [
      "베르사유 정원을 모티브로 한 튤립 정원",
      "대규모 튤립 식재와 대형 조형물",
      "야간 태안 빛축제 연계",
      "봄꽃정원·포토존"
    ],
    "programs": [
      "튤립 정원과 대형 조형물 전시",
      "베르사유 정원을 모티브로 한 카펫 정원",
      "야간 태안 빛축제(18:30~21:30)",
      "봄꽃정원 연장 운영"
    ],
    "transit": "태안공영버스터미널에서 700·701·702·704·706·710·720·722·730·731·732번 버스로 이동해 '신온1리' 하차 후 도보 약 17분, 또는 731번으로 '모레논' 하차 후 도보 약 2분(2026년 안내 기준). 노선과 배차는 변경될 수 있습니다.",
    "parking": "전용 무료 주차장(제1~3주차장)과 대형버스·장애인 주차 공간이 마련되어 있었습니다(2026년 기준). 주말·성수기에는 혼잡하므로 평일 오전 방문이 유리합니다.",
    "facilities": "유모차·휠체어 무료 대여(선착순), 사물함, 수유실이 있었습니다(2026년 기준). 재입장은 불가한 것으로 안내되어 있습니다.",
    "rain": "야외 정원 중심이라 비·바람에 따라 개화와 운영이 달라집니다. 일부 프로그램은 축소될 수 있으니 방문 전 주최측 공지로 운영 여부를 확인하세요.",
    "nearby": "꽃지해수욕장·신두리 해안사구·안면도가 가깝고, 태안읍·남면 일대 리조트·펜션 숙소와 태안 시장 식당가가 있습니다. 봄 주말 숙소는 미리 예약하는 것이 좋습니다.",
    "faq": [
      {
        "q": "2027년 태안 세계튤립꽃박람회는 언제 열리나요?",
        "a": "주최측 안내로는 2027년 4월 초 개막 예정이며 정확한 기간은 아직 발표되지 않았습니다. 방문 전 주최측 공지를 꼭 확인해 주세요."
      },
      {
        "q": "장소는 어디인가요?",
        "a": "충청남도 태안군 남면 마검포길 200(네이처월드) 일원입니다. 2026년부터 기존 꽃지해수욕장 일원에서 장소가 바뀌었습니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "2026년 기준 성인 14,000원 등 유료로 운영되었습니다. 2027년 요금은 변경될 수 있으므로 주최측 공지에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Taean World Tulip Flower Exhibition",
      "summary": "One of the world's five major tulip festivals, held at Nature World near Magumpo in Taean, with Versailles-style gardens and an evening light festival."
    },
    "source": "각 주최측·지자체 공개 자료 및 한국관광공사 대한민국 구석구석 (2026-12-21 확인)",
    "no": 11
  },
  {
    "slug": "hampyeong-butterfly",
    "name": "함평나비대축제",
    "nameEn": "Hampyeong Butterfly Festival",
    "region": "전남 함평",
    "regionEn": "Hampyeong, Jeonnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 4월 말~5월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 4월 24일(금)~5월 5일(화) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "함평군 엑스포공원 일원",
    "address": "전남광주통합특별시 함평군 함평읍 곤재로 27",
    "lat": 35.0591629478,
    "lng": 126.5221985649,
    "fee": "입장료 유료",
    "hours": "9:00~18:00 (야간 무료개장)",
    "organizer": "함평군 · (재)함평축제관광재단",
    "phone": "061-320-2247",
    "homepage": "https://www.hpftf.or.kr/contentsView.do?pageId=www142",
    "cover": "/festivals/img/hampyeong-butterfly.jpg",
    "qrPng": "/festivals/qr/hampyeong-butterfly.png",
    "qrSvg": "/festivals/qr/hampyeong-butterfly.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "꽃과 나비가 함께하는 함평 엑스포공원 봄 소풍",
    "summary": [
      "함평 엑스포공원 일원에서 열리는 봄 축제로, 꽃과 나비를 주제로 한 경관과 체험 프로그램이 풍성합니다. 야외·실내 나비날리기와 나비 먹이주기 체험이 대표적입니다.",
      "나비 퍼레이드와 가족 공연, 습지 미로탈출 등 아이 동반 가족이 즐길 프로그램이 많습니다. 입장료가 있는 유료 축제입니다."
    ],
    "highlights": [
      "실내외 나비날리기·먹이주기",
      "나비 판타지아 퍼레이드",
      "싱어롱쇼·나비 콘서트",
      "습지 미로탈출·문화체험"
    ],
    "programs": [
      "공연 프로그램 - 나비의 꿈 싱어롱쇼(핑크퐁과 아기상어) - 나비 판타지아 퍼레이드쇼 - 나비 댄스크루 경연대회 - 나비 콘서트 in Day",
      "체험 프로그램 - 야외 및 실내 나비날리기 - 나비 먹이주기, 나비와 함께 왈츠를 체험 - 황박이의 행운 아이템 가챠 - 중국 사천성 문화체험 - 습지 미로탈출 체험 등"
    ],
    "transit": "함평역·함평버스터미널에서 엑스포공원까지 도보 또는 택시로 이동할 수 있습니다. 호남선 열차와 광주·무안 방면 버스로 접근이 가능합니다.",
    "parking": "함평엑스포공원 주차장이 넓게 마련되어 있으나 축제 기간 주말에는 차량이 몰릴 수 있습니다.",
    "facilities": "엑스포공원 내 화장실·수유실·식당·안내소가 있고, 유모차·휠체어 이동이 대체로 수월합니다. 야간 무료 개장 시간이 운영됩니다.",
    "rain": "실내 전시도 함께 운영되어 비가 와도 관람 범위가 넓은 편이지만, 야외 퍼레이드·공연은 변경될 수 있습니다.",
    "nearby": "함평자연생태공원·함평천지전통시장이 가깝고, 함평읍내 식당·숙소가 공원에서 차로 10분 거리입니다.",
    "faq": [
      {
        "q": "함평나비대축제는 보통 언제 열리나요?",
        "a": "보통 4월 말부터 5월 초까지 열립니다. 2026년에는 4월 24일~5월 5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "네, 입장료가 있는 유료 축제입니다. 요금과 할인 대상은 주최측 공지에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Hampyeong Butterfly Festival",
      "summary": "A spring festival in Hampyeong Expo Park themed on flowers and butterflies, with butterfly releases, parades and family experiences."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 12
  },
  {
    "slug": "gokseong-rose",
    "name": "곡성세계장미축제",
    "nameEn": "Gokseong World Rose Festival",
    "region": "전남 곡성",
    "regionEn": "Gokseong, Jeonnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 5월 중순~말",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 5월 22일(금)~31일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "곡성섬진강기차마을",
    "address": "전남광주통합특별시 곡성군 오곡면 기차마을로 232",
    "lat": 35.2773776987,
    "lng": 127.3080154885,
    "fee": "유료(곡성군민, 국가유공자, 장애인 무료)",
    "hours": "08:00~22:00",
    "organizer": "곡성군",
    "phone": "061-360-8471",
    "homepage": "https://www.gokseong.go.kr/tour/festivity/rose",
    "cover": "/festivals/img/gokseong-rose.jpg",
    "qrPng": "/festivals/qr/gokseong-rose.png",
    "qrSvg": "/festivals/qr/gokseong-rose.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "섬진강 기차마을 1,004종 장미정원",
    "summary": [
      "곡성 섬진강기차마을에 조성된 약 75,000㎡ 장미정원에서 열리는 축제입니다. 1,004종의 유럽산 희귀 장미와 사계절 초화가 어우러진 꽃 경관을 감상할 수 있습니다.",
      "장미공원 버스킹, 브라스 카니발, 달빛 로즈 클래식, 황금장미 찾기 스탬프 투어 등 공연·체험 프로그램이 운영됩니다. 입장료가 있는 유료 축제입니다."
    ],
    "highlights": [
      "1,004종 장미정원",
      "장미공원 브라스 카니발·버스킹",
      "달빛 로즈 클래식",
      "황금장미 찾기·스탬프 투어"
    ],
    "programs": [
      "주민참여 프로그램 - 곡성 청소년 꿈놀자오케스트라, 올데이로즈 퍼레이드",
      "메인프로그램 - 로맨틱 로즈 프로포즈, 로즈시네마, 장미공원 브라스 카니발, 장미공원 버스킹 챌린지, 달빛 로즈 클래식, 월드요들 페스티벌",
      "부대프로그램 - 리듬앤 로즈뮤직, 로즈 그루브 콘서트, 견생조각전, 곡성세계장미축제 기념 기획전, 곡성어린이도서관 축제기념 프로그램",
      "소비자 참여 프로그램 - 행운의 황금장미를 찾아라, 장미 talk talk 이벤트, 로지의 스탬프 투어, 각종 체험 프로그램 등"
    ],
    "transit": "곡성역(전라선 KTX·무궁화호)에서 섬진강기차마을 방향으로 이동하면 편합니다. 곡성버스터미널에서도 버스나 택시로 접근할 수 있습니다.",
    "parking": "섬진강기차마을 주차장이 마련되어 있으나 주말에는 혼잡할 수 있습니다. 열차 시간과 연계하면 이동이 수월합니다.",
    "facilities": "기차마을 내 화장실·식당·카페·열차 체험 시설이 있고, 장미정원 산책로가 길어 편한 신발을 권합니다.",
    "rain": "비·바람이 오면 장미가 빠르게 질 수 있고 야간 공연이 조정될 수 있습니다. 개화 상태와 운영 일정은 주최측 공지를 확인하세요.",
    "nearby": "섬진강기차마을·침실협곡·곡성읍 식당과 숙소가 가깝습니다. 강 주변 산책과 자전거 여행도 함께 즐기기 좋습니다.",
    "faq": [
      {
        "q": "곡성세계장미축제는 보통 언제 열리나요?",
        "a": "보통 5월 중순부터 말까지 열립니다. 2026년에는 5월 22일~31일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "네, 유료 축제입니다(곡성군민·국가유공자·장애인 등은 무료 안내). 요금은 주최측 공지에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Gokseong World Rose Festival",
      "summary": "A rose festival in the Seomjingang Train Village in Gokseong, featuring a 75,000-square-metre garden of over 1,000 rose varieties."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 13
  },
  {
    "slug": "damyang-bamboo",
    "name": "담양 대나무축제",
    "nameEn": "Damyang Bamboo Festival",
    "region": "전남 담양",
    "regionEn": "Damyang, Jeonnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 5월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 5월 1일(금)~5일(화) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "담양종합체육관, 죽녹원, 담빛음악당 일원",
    "address": "전남광주통합특별시 담양군 담양읍 죽녹원로 130",
    "lat": 35.325206271,
    "lng": 126.9878901989,
    "fee": "무료*죽녹원 3,000원 전액 페이백(쿠폰지급)",
    "hours": "10:00~21:00",
    "organizer": "(사)담양대나무축제위원회",
    "phone": "061-380-3152",
    "homepage": "https://www.bamboofestival.co.kr/index.do",
    "cover": "/festivals/img/damyang-bamboo.jpg",
    "qrPng": "/festivals/qr/damyang-bamboo.png",
    "qrSvg": "/festivals/qr/damyang-bamboo.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "죽녹원 대숲에서 낮에는 체험, 밤에는 빛",
    "summary": [
      "담양종합체육관·죽녹원·담빛음악당 일원에서 열리는 대나무 축제입니다. '빛나라 빛나, 대나무!'를 슬로건으로 낮에는 대숲 체험과 공연, 밤에는 빛으로 물든 대숲을 선보입니다.",
      "죽신제와 대나무 뗏목 수상체험, 대나무 물총, 전국 청소년 그림그리기 대회와 아이들을 위한 뮤지컬이 함께 열립니다. 입장은 무료이고 죽녹원은 3,000원 전액 페이백으로 운영되었습니다."
    ],
    "highlights": [
      "죽녹원 대숲 산책로",
      "대나무 뗏목 수상체험·물총",
      "죽신제·전통장 경진",
      "대숲 영화관·어린이 뮤지컬"
    ],
    "programs": [
      "메인프로그램 - 축하공연(윤도현밴드, 알리, 남진, 황민호 등) - 죽신제, 전통장과 죽순을 활용한 '맛이 죽(竹)여주네' 경진대회 개최 - 전국 스피드드론 경진대회 및 체험 프로그램, 어린이날 특집 나만의 드론 만들기 체험 - 관광캐릭터 팝업스토어 운영",
      "부대프로그램 - 담빛 청소년 댄스페스티벌, 핑크퐁 베베핀 어린이 뮤지컬 - 대숲 영화관 운영(5/2 저녁) - 전국 청소년 그림그리기 대회 - 죽제품 전시, 대나무 쉼터 - 담양농특산물 판매 등",
      "소비자 참여 프로그램 - 대나무 뗏목 수상체험, 대나무 물총, 투호, 링던지기, 대나무 목마타기 등 대나무 테마 놀이체험 - 관광캐릭터와 함께하는 거리이벤트 '대쪽이랑 놀자, 축제장 한바퀴', 운수대통 거리이벤트 - 대나무 소원패 달기 등 다양한 체험 프로그램 운영"
    ],
    "transit": "담양버스터미널에서 죽녹원·담양종합체육관까지 도보 또는 버스로 이동합니다. 광주에서 담양 방면 시내·시외버스가 잦아 접근이 편합니다.",
    "parking": "죽녹원 주변 공영주차장이 있지만 주말에는 혼잡합니다. 행사 기간 임시주차장·셔틀 운영 여부를 확인하세요.",
    "facilities": "죽녹원 내 화장실·안내소·카페가 있고, 대숲 산책로는 그늘이 많습니다. 유모차 이동 가능 구간은 현장 안내를 확인하세요.",
    "rain": "대숲은 비가 와도 운치가 있지만 미끄럼에 주의해야 합니다. 야간 조명·무대 공연은 우천 시 변경될 수 있습니다.",
    "nearby": "담양 메타세쿼이아길·관방제림·죽녹원이 가깝고, 담양 떡갈비·국수거리 식당과 한옥 숙소가 있습니다.",
    "faq": [
      {
        "q": "담양 대나무축제는 보통 언제 열리나요?",
        "a": "보통 5월 초에 열립니다. 2026년에는 5월 1일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "죽녹원 입장료가 있나요?",
        "a": "죽녹원 입장료 3,000원을 쿠폰으로 전액 페이백하는 방식이 운영되었습니다(2026년 기준). 변경될 수 있으니 현장 안내를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Damyang Bamboo Festival",
      "summary": "A spring bamboo festival in Damyang's Juknokwon bamboo grove, combining daytime hands-on activities with illuminated bamboo forest evenings."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 14
  },
  {
    "slug": "boseong-tea",
    "name": "보성다향대축제",
    "nameEn": "Boseong Tea Festival (Dahyang Festival)",
    "region": "전남 보성",
    "regionEn": "Boseong, Jeonnam",
    "season": "spring" as const,
    "seasonKo": "봄",
    "months": "매년 5월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 5월 1일(금)~5일(화) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "한국차문화공원 및 보성차밭 일원",
    "address": "전남광주통합특별시 보성군 보성읍 녹차로 775",
    "lat": 34.719837525,
    "lng": 127.0817208222,
    "fee": "무료",
    "hours": "10:00~19:00",
    "organizer": "보성차생산자조합 · 보성다향대축제추진위원회",
    "phone": "061-850-5211~4",
    "homepage": "https://teafestival.clickn.co.kr/",
    "cover": "/festivals/img/boseong-tea.jpg",
    "qrPng": "/festivals/qr/boseong-tea.png",
    "qrSvg": "/festivals/qr/boseong-tea.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "초록 차밭에서 찻잎을 따고 차를 마시는 봄",
    "summary": [
      "보성 한국차문화공원과 보성차밭 일원에서 열리는 녹차 축제입니다. 49회째를 맞은 축제는 보성말차를 주제로 차밭 경관과 차 체험을 선보입니다.",
      "찻잎 따기, 차 만들기, 녹차 테라피와 차밭에서 즐기는 프리미엄 티파티 '오후의 차밭' 등이 대표 프로그램입니다. 관람은 무료입니다."
    ],
    "highlights": [
      "오후의 차밭 그랜드 티파티",
      "찻잎 따기·차 만들기 체험",
      "녹차 테라피·보성차 시음",
      "차밭 경관 산책"
    ],
    "programs": [
      "메인 프로그램 - 오후의 차밭(그랜드 티파티) : 보성차와 특산물 디저트 코스를 감미로운 음악과 함께 90분간 즐기는 프리미엄 티파티. 사전 예약 및 현장 접수를 통해 참여 가능한 보성다향대축제 대표 콘텐츠 - 차만들기 체험: 전통 방식으로 찻잎을 직접 덖어 차를 완성하며 제다 과정을 이해하고, 보성차의 깊은 맛을 경험하는 프로그램 - 보성애 물든 달: 축제장에서 즐기…",
      "부대 프로그램 - 차문화행사: 다향깃발퍼레이드, 다신제, 라이브커머스, 말차 격불체험 등 - 경연행사: 보성티 마스터컵, 전국 학생차예절경연대회 - 전시행사: 차 문화실, 역사실, 생활실, 보성 도예가 생활 전시회, 생태 북 라운지, 말레이시아 문화관, 그린다향 비움, 세계 차 식물원 등 - 공연행사: 보성 Tea-Concert, 그린 콘서트, 노래하는 말차씨(지역가수…",
      "체험프로그램 - 보성아 반가워: 미션투어, 소원지 쓰기, 나만의 차 마시기 등 - 보성아 즐겨보자: 차만들기, 말차 칵테일 만들기, 녹차비누만들기, 키링 만들기, 키즈존(에어바운스) 등 - 보성아 힐링하자: 찻잎따기, 그린티테라피, 녹차족욕체험, 티 칵테일 만들기, 차밭보물찾기, 차밭스냅사진, 야간 백팩킹 '보성에 물든달' 등",
      "기타(먹거리 등) - 보성차판매관, 보성특화먹거리부스, 향토식당, 프랜차이즈존, 팝업스토어, 농특산물 마켓 등"
    ],
    "transit": "보성버스터미널에서 한국차문화공원·차밭 방면 버스나 택시로 이동합니다. 차밭 구간 배차가 적을 수 있어 시간표를 확인하세요.",
    "parking": "한국차문화공원과 차밭 주변 주차장이 있으나 주말에는 혼잡합니다. 셔틀 운행 여부는 주최측 공지를 확인하세요.",
    "facilities": "차문화공원 내 화장실·안내소·시음 공간이 있고, 차밭 언덕길이 있어 편한 신발이 필요합니다.",
    "rain": "차밭이 안개에 잠기는 날도 운치 있지만, 비가 오면 야외 체험과 티파티가 조정될 수 있습니다. 우산·우비를 준비하세요.",
    "nearby": "보성 녹차밭(대한다원)·율포해수욕장·보성시내 식당(녹차 요리)이 가깝습니다. 차밭 주변 펜션과 보성읍 숙소를 이용할 수 있습니다.",
    "faq": [
      {
        "q": "보성다향대축제는 보통 언제 열리나요?",
        "a": "보통 5월 초에 열립니다. 2026년에는 5월 1일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "티파티는 예약이 필요한가요?",
        "a": "사전 예약과 현장 접수를 함께 받았습니다(2026년 기준). 참여 방법은 주최측 공지에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Boseong Tea Festival (Dahyang Festival)",
      "summary": "A green tea festival in Boseong's terraced tea fields, with tea-leaf picking, tea making, tea therapy and a grand tea party."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 15
  },
  {
    "slug": "gangneung-dano",
    "name": "강릉단오제",
    "nameEn": "Gangneung Danoje Festival",
    "region": "강원 강릉",
    "regionEn": "Gangneung, Gangwon",
    "season": "summer",
    "seasonKo": "여름",
    "months": "매년 6월 (단오 전후)",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 6월 15일(월)~22일(월) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "강릉시 남대천 행사장",
    "address": "강원특별자치도 강릉시 단오장길 1",
    "lat": 37.7481582843,
    "lng": 128.8949883724,
    "fee": "무료",
    "hours": "10:00~21:00",
    "organizer": "(사)강릉단오제위원회 · (사)강릉단오제보존회",
    "phone": "033-651-1593",
    "homepage": "http://www.danojefestival.or.kr",
    "cover": "/festivals/img/gangneung-dano.jpg",
    "qrPng": "/festivals/qr/gangneung-dano.png",
    "qrSvg": "/festivals/qr/gangneung-dano.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "유네스코 인류무형문화유산, 천년의 단오굿판",
    "summary": [
      "유네스코 인류무형문화유산이자 천년 전통을 이어온 대한민국 대표 전통 축제입니다. 강릉 남대천 행사장 일원에서 제례와 굿판, 전국 최대 규모의 난장이 어우러집니다.",
      "관노가면극, 단오굿, 대관령산신제 등 지정문화유산 행사와 농악경연·무대공연·국외 초청공연 등 13개 분야의 프로그램이 운영됩니다. 관람은 무료입니다."
    ],
    "highlights": [
      "단오굿·관노가면극",
      "대관령산신제·영신행차",
      "전통연희 한마당",
      "농악경연대회·난장"
    ],
    "programs": [
      "지정문화유산 행사 - 신주빚기 - 대관령산신제 - 대관령국사성황제 - 구산서낭제 - 학산서낭제 - 봉안제 - 영신제 - 영신행차 - 조전제 - 단오굿 - 관노가면극 - 송신제·소제",
      "전통연희 한마당 - 국가무형유산 공연 - 道무형문화유산 공연 - 지역무형문화유산 공연 - 전통혼례",
      "무대공연예술제 - 무대공연예술행사 - 국내예술단초청공연 - 국내교류공연단초청",
      "국외 초청공연 - 일본 구라요시 - 중국 형주시, 가흥시 - 필리핀 인당시 - 태국 - 몽골 어린이왕국",
      "경연대회페스티벌 - 농악경연대회 - 강릉사투리경연대회 - 전국민요경창대회 - 전국한국무용대회 - 전국남녀 시조경창대회"
    ],
    "transit": "강릉역·강릉고속버스터미널에서 남대천 행사장까지 버스나 도보로 이동합니다. 축제 기간 시내버스 증회와 교통 안내를 확인하세요.",
    "parking": "남대천 행사장 주변 주차 공간이 제한적이고 행사 기간 혼잡합니다. 강릉역·터미널 쪽에 차를 두고 도보·버스로 이동하는 방법이 낫습니다.",
    "facilities": "행사장 내 안내소·화장실·먹거리 장터·체험 부스가 운영됩니다. 전통문화 체험이 많아 여유 있게 둘러보는 일정을 추천합니다.",
    "rain": "비가 오면 야외 굿판과 공연 일부가 축소·변경될 수 있습니다. 주최측 공지를 확인하고 우산·우비를 준비하세요.",
    "nearby": "강릉 커피거리·주문진·경포대가 가깝고, 강릉 시내 식당·호텔·한옥 숙소가 많습니다. 강릉단오제 기간 숙소는 조기 마감될 수 있습니다.",
    "faq": [
      {
        "q": "강릉단오제는 보통 언제 열리나요?",
        "a": "매년 단오(음력 5월 5일) 전후로 열립니다. 2026년에는 6월 15일~22일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 참여할 수 있으며, 일부 체험·공연은 별도 예약이나 요금이 있을 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Gangneung Danoje Festival",
      "summary": "A UNESCO intangible cultural heritage festival in Gangneung with shamanic rituals, mask plays, traditional performances and a huge market."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 16
  },
  {
    "slug": "daegu-chimac",
    "name": "대구치맥페스티벌",
    "nameEn": "Daegu Chimac Festival",
    "region": "대구 달서",
    "regionEn": "Dalseo, Daegu",
    "season": "summer",
    "seasonKo": "여름",
    "months": "매년 7월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 7월 1일(수)~5일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "두류공원 일원",
    "address": "대구광역시 달서구 공원순환로 36 (두류동)",
    "lat": 35.8508968806,
    "lng": 128.5587905692,
    "fee": "무료 (일부 유료, 프리미엄 사전예약존 1테이블 85,000원)",
    "hours": "18:00-22:00",
    "organizer": "(사)한국치맥산업협회 · 대구치맥페스티벌 조직위원회",
    "phone": "053-248-9998",
    "homepage": "https://www.chimacfestival.com/",
    "cover": "/festivals/img/daegu-chimac.jpg",
    "qrPng": "/festivals/qr/daegu-chimac.png",
    "qrSvg": "/festivals/qr/daegu-chimac.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "치킨과 맥주, 여름 두류공원의 흥",
    "summary": [
      "치킨과 맥주를 결합한 국내 최대 규모의 식음 축제로, 대구 두류공원 일원에서 열립니다. 2013년 시작 이후 관람객 100만 명을 넘어서는 대구 대표 여름 축제입니다.",
      "2.28 자유광장의 물놀이존 '대프리카 워터피아', 360도 중앙 무대, K-POP 콘서트와 치맥 스트리트가 이어집니다. 입장은 무료이고 일부 프리미엄존은 유료입니다."
    ],
    "highlights": [
      "대프리카 워터피아 물놀이존",
      "K-치맥스트리트·치맥떼창클럽",
      "360도 중앙무대·치맥 K-POP 콘서트",
      "치상낙원 EGG섬"
    ],
    "programs": [
      "28 자유광장 - 대프리카 워터피아 - 치맥과 워터 조합으로 국내 최대 여름 물놀이 메카로 부상 (프리미엄 사전예약존 운영)",
      "두류공원2공영주차장 - 치맥떼창클럽 - 치맥과 떼창의 열기로 세계인이 하나되는 나이트 클럽 식음 테마 공간",
      "두류공원로드 일대 - K-치맥스트리트 - 행사장 전역을 연결하며, 모두가 자유롭게 머물고 즐기는 k-치맥 대표 스트리트",
      "코오롱 야외음악당 - 치상낙원EGG섬 - 2025치맥페 최고 인기 테마의 귀한, 치상낙원 에그아일랜드",
      "관람행사, 참여행사 - 치맥K-POP 콘서트, 초청공연, 프리미엄사전예약존, 치킨, 맥주 등 먹거리 부스 운영, 치맥포토존, MD샵 등 진행 예정 (추가될 예정)"
    ],
    "transit": "대구 지하철 2호선 두류역 또는 내당역에서 두류공원까지 도보로 이동할 수 있습니다. 행사 기간 주변 도로가 통제될 수 있어 지하철을 권합니다.",
    "parking": "두류공원 공영주차장이 있으나 축제 기간에는 매우 혼잡합니다. 두류역 주변에 차를 두고 지하철·도보로 이동하는 편이 빠릅니다.",
    "facilities": "행사장 내 화장실·먹거리 부스·물놀이 시설이 운영됩니다. 온열 질환 예방을 위해 모자·자외선 차단제·생수를 챙기세요.",
    "rain": "여름 소나기·폭염에 따라 야외 공연과 물놀이존 운영이 변경될 수 있습니다. 폭염특보 시 온열 질환 예방 안내에 주의하세요.",
    "nearby": "대구 시내 호텔·모텔, 서문시장·동성로 상권이 지하철로 가깝습니다. 축제 기간 주말 대구 숙소는 미리 예약하는 것이 좋습니다.",
    "faq": [
      {
        "q": "대구치맥페스티벌은 보통 언제 열리나요?",
        "a": "보통 7월 초에 열립니다. 2026년에는 7월 1일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "입장은 무료이며 일부 프리미엄 사전예약존은 유료로 운영됩니다."
      }
    ],
    "en": {
      "tagline": "Daegu Chimac Festival",
      "summary": "Korea's largest chicken-and-beer festival at Duryu Park in Daegu, with water-play zones, K-pop stages and night concerts."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 17
  },
  {
    "slug": "boryeong-mud",
    "name": "보령머드축제",
    "nameEn": "Boryeong Mud Festival",
    "region": "충남 보령",
    "regionEn": "Boryeong, Chungnam",
    "season": "summer",
    "seasonKo": "여름",
    "months": "매년 7월~8월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 7월 24일(금)~8월 9일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "보령머드엑스포광장",
    "address": "충청남도 보령시 신흑동",
    "lat": 36.314822,
    "lng": 126.515029,
    "fee": "일반존 (성인 [월-목]12,000 [금-일] 16,000)패밀리존 (어린이 [월-목] 11,000 [금-일] 13,000)",
    "hours": "13:00~18:00(주말/금~일10:00~18:00)",
    "organizer": "보령시 · 재단법인 보령축제관광재단",
    "phone": "041-930-0891",
    "homepage": "https://mudfestival.or.kr/festival/view",
    "cover": "/festivals/img/boryeong-mud.jpg",
    "qrPng": "/festivals/qr/boryeong-mud.png",
    "qrSvg": "/festivals/qr/boryeong-mud.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "대천해수욕장에서 온몸으로 머드를 즐긴다",
    "summary": [
      "대천해수욕장 옆 보령머드엑스포광장에서 열리는 글로벌 체험형 여름 축제입니다. 일반존·패밀리존·워터파크존에서 머드 체험과 물놀이를 즐길 수 있습니다.",
      "머드 몹신 공연, DJ·EDM 공연, 드론 라이트쇼와 야간 공연까지 낮과 밤 모두 프로그램이 이어집니다. 입장은 무료지만 머드 체험존은 유료입니다."
    ],
    "highlights": [
      "머드체험존(일반존·패밀리존·워터파크존)",
      "머드 몹신·머드 물대포",
      "개막 K-POP 공연·드론 라이트쇼",
      "머드가요제·야간퍼레이드"
    ],
    "programs": [
      "공식 프로그램 - 개막식 - 폐막식",
      "체험 프로그램 - 머드체험존(일반존&머드런/패밀리존/워터파크존) - 머드몹신공연 - 머드온더비치 나이트 - 머드캐스크존 - 컬러머드페인팅 - 머드뷰티케어 - 머드포토존 - 어린이 체험프로그램 등",
      "공연 프로그램 - 개막공연 K-POP 슈퍼라이브 - 폐막공연 K-트롯 슈퍼콘서트 - 빅머드쇼 - 머드락페스타 - K-힙합페스티벌 (DAY1) (DAY2) - 8090 나이트쇼 - 드론 라이트쇼 - 머드나잇퍼레이드 - 머드가요제 - 열린무대 및 머드버스킹",
      "전시/판매 프로그램 - 머드화장품 및 캐릭터 전시 판매 - 보령 특산품, 홍보부스 전시·판매 - 글로벌 푸드존 - 로컬 배달존 - 글로벌축제박람회 - 협찬기업홍보관",
      "연계 프로그램 - 보령머드 월드투어 - 시민문화한마당 - 지역소비촉진할인쿠폰 - 체험존 연계 지역화폐 증정 - 머드팩맨 퍼포먼스 - 머드트레인 - 공군 블랙이글스 에어쇼 - 보령머드축제 위드 마이케이페스타 등 [운영시간] (주중(월-목)) 13:00 ~ 18:00 (주말(금-일)) 10:00~18:00 Break time 13:30 ~ 14:30 ※"
    ],
    "transit": "장항선 대천역에서 대천해수욕장·머드엑스포광장 방면 버스나 택시로 이동합니다. 서울·수도권에서 KTX·시외버스로 대전·보령을 경유하는 경로도 있습니다.",
    "parking": "대천해수욕장 주변 주차장이 많지만 축제 성수기에는 매우 혼잡하고 요금이 부과될 수 있습니다. 가급적 대중교통을 이용하세요.",
    "facilities": "행사장 내 탈의실·샤워장·물품 보관소·화장실이 운영됩니다. 머드 체험 후 갈아입을 옷과 수건, 방수 가방을 꼭 준비하세요.",
    "rain": "우천 시에는 운영이 축소될 수 있지만, 비가 와도 대부분 체험은 진행되는 편입니다. 낙뢰·강풍 시 야외 수영·공연이 중단될 수 있습니다.",
    "nearby": "대천해수욕장 숙소·펜션과 해산물 식당이 밀집해 있고, 무창포해수욕장·죽도·보령시내가 가깝습니다. 성수기 숙소는 몇 달 전에 마감되기도 합니다.",
    "faq": [
      {
        "q": "보령머드축제는 보통 언제 열리나요?",
        "a": "보통 7월 중순부터 8월 중순까지 열립니다. 2026년에는 7월 24일~8월 9일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "머드 체험 요금은 얼마인가요?",
        "a": "2026년 기준 일반존 성인 12,000원(월~목)~16,000원(금~일), 패밀리존 어린이 11,000원~13,000원이었습니다. 2027년 요금은 달라질 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Boryeong Mud Festival",
      "summary": "Korea's famous summer mud festival on Daecheon Beach in Boryeong, with mud zones, water park, K-pop concerts and night shows."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 18
  },
  {
    "slug": "buyeo-seodong-lotus",
    "name": "부여서동연꽃축제",
    "nameEn": "Buyeo Seodong Lotus Festival",
    "region": "충남 부여",
    "regionEn": "Buyeo, Chungnam",
    "season": "summer",
    "seasonKo": "여름",
    "months": "매년 7월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 7월 3일(금)~5일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "서동공원",
    "address": "충청남도 부여군 부여읍 동남리",
    "lat": 36.27204,
    "lng": 126.910626,
    "fee": "무료",
    "hours": "09:00~22:00",
    "organizer": "부여군 · 백제문화재단",
    "phone": "041-837-2518",
    "homepage": "https://xn--js0bz0g15jvvd8vh0a700bh8n.kr/",
    "cover": "/festivals/img/buyeo-seodong-lotus.jpg",
    "qrPng": "/festivals/qr/buyeo-seodong-lotus.png",
    "qrSvg": "/festivals/qr/buyeo-seodong-lotus.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "궁남지 천만 송이 연꽃과 서동·선화의 사랑 이야기",
    "summary": [
      "백제 무왕과 선화공주의 사랑 이야기가 깃든 궁남지와 서동공원에서 열리는 여름 축제입니다. 궁남지는 우리나라 최고(最古)의 인공연못으로 알려져 있습니다.",
      "궁남지를 배경으로 한 수상뮤지컬 '궁남지 판타지', 야간 퍼레이드 '서동나이트퍼레이드', 물총대전과 연지 카누탐험 등이 운영됩니다. 입장은 무료입니다."
    ],
    "highlights": [
      "궁남지 연꽃 만개 경관",
      "수상뮤지컬 궁남지 판타지",
      "서동나이트퍼레이드",
      "백제 수군 물총대전·연지 카누탐험"
    ],
    "programs": [
      "대표프로그램 - 궁남지 판타지 : 서동과 선화의 사랑과 연꽃을 모티브로 수상무대에서 펼쳐지는 수상뮤지컬 - 서동나이트퍼레이드 : 부여시가지에서 펼쳐지는 야간 퍼레이드 - 백제 수군 훈련소 '물총대전' : 무더위 속 원도심에서 즐기는 대규모 물싸움 및 공연",
      "체험프로그램 - 연지 카누탐험 : 연지 속 연꽃을 관람하며 즐기는 카누체험 - 웰컴 투 서동 : 백제시대를 체험 할 수 있는 프로그램 구성 운영 - 123 사비 공예 : 부여 청년예술인이 참여하는 공예체험 - 연잎차 다도 시연",
      "야간 경관 - 야(夜)한밤에 궁남지 : 동적인 파노라마 LED 등 다양한 감성・사랑포토존 공간 조성"
    ],
    "transit": "부여버스터미널에서 궁남지·서동공원까지 버스나 택시로 이동합니다. 부여 시가지와 가까워 도보·자전거 이동도 가능합니다.",
    "parking": "서동공원·궁남지 주변에 주차장이 마련되어 있으나 축제 기간 저녁에는 혼잡할 수 있습니다.",
    "facilities": "공원 내 화장실·안내소·먹거리 부스가 있고, 야간 경관조명이 운영됩니다. 물놀이 프로그램 참여 시 여벌 옷을 준비하세요.",
    "rain": "비가 오면 물총대전·수상 공연이 조정될 수 있습니다. 연꽃 개화 상태와 프로그램 일정은 주최측 공지를 확인하세요.",
    "nearby": "부여 정림사지·부소산성·낙화암·구드래나루가 가깝고, 부여 시내 식당(연잎밥·백제 음식)과 숙소가 있습니다.",
    "faq": [
      {
        "q": "부여서동연꽃축제는 보통 언제 열리나요?",
        "a": "보통 7월 초에 열립니다. 2026년에는 7월 3일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 관람할 수 있으며 일부 체험은 유료일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Buyeo Seodong Lotus Festival",
      "summary": "A summer lotus festival at Gungnamji Pond in Buyeo, with illuminated lotus fields, a water musical and a night parade."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 19
  },
  {
    "slug": "busan-sea",
    "name": "부산바다축제",
    "nameEn": "Busan Sea Festival",
    "region": "부산 사하",
    "regionEn": "Saha, Busan",
    "season": "summer",
    "seasonKo": "여름",
    "months": "매년 8월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 8월 7일(금)~13일(목) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "다대포 해수욕장 일원",
    "address": "부산광역시 사하구 다대동",
    "lat": 35.046996,
    "lng": 128.966195,
    "fee": "무료 (일부 유료)",
    "hours": "11:00~22:00",
    "organizer": "부산광역시 · 부산축제조직위원회",
    "phone": "051-713-5000",
    "homepage": "https://festivalbusan.com/seafestival/",
    "cover": "/festivals/img/busan-sea.jpg",
    "qrPng": "/festivals/qr/busan-sea.png",
    "qrSvg": "/festivals/qr/busan-sea.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "다대포 해변의 노을과 불꽃, 부산 여름",
    "summary": [
      "다대포 해수욕장 일원에서 열리는 부산 대표 여름 축제입니다. 30주년을 맞은 축제는 탁 트인 바다와 낙조를 배경으로 공연과 체험을 선보입니다.",
      "개막일 밤에는 다대불꽃쇼가 펼쳐지고, 선셋비치클럽·청춘해방구역·분수놀이터·다대비치마켓 등이 운영됩니다. 대부분 무료로 참여할 수 있습니다."
    ],
    "highlights": [
      "다대불꽃쇼 개막 행사",
      "선셋비치클럽·다대포차 스테이지",
      "분수놀이터·다대비치마켓",
      "청춘해방구역"
    ],
    "programs": [
      "메인프로그램 - 개막행사 - 다대불꽃쇼 - 다대포차(다대포차 스테이지) - 선셋비치클럽(선셋펍, 선셋클럽) - 청춘해방구역",
      "부대 프로그램 - 분수놀이터 - 다대비치마켓"
    ],
    "transit": "부산 지하철 1호선 다대포해수욕장역에서 도보 거리입니다. 개막 불꽃쇼 시간대에는 인파가 몰리므로 안전 안내에 따라 이동하세요.",
    "parking": "다대포 해수욕장 주변 주차장이 있으나 축제 기간, 특히 불꽃쇼 당일에는 조기 만차와 교통 통제가 심합니다. 지하철 이용을 권합니다.",
    "facilities": "해수욕장 내 화장실·샤워장·안내소·편의점이 있으며, 여름 해변 축제인 만큼 방수·자외선 차단 준비가 필요합니다.",
    "rain": "비·강풍이 오면 불꽃쇼와 해변 무대 공연이 연기·취소될 수 있습니다. 기상 특보와 주최측 공지를 확인하세요.",
    "nearby": "다대포 해변 식당가·카페와 낙조 명소 아미산 전망대가 가깝고, 부산 시내 숙소는 지하철로 이동할 수 있습니다.",
    "faq": [
      {
        "q": "부산바다축제는 보통 언제 열리나요?",
        "a": "보통 8월 초에 열립니다. 2026년에는 8월 7일~13일 다대포 해수욕장 일원에서 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "불꽃쇼는 유료인가요?",
        "a": "다대불꽃쇼는 무료로 관람할 수 있습니다. 일부 프로그램은 유료일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Busan Sea Festival",
      "summary": "Busan's summer beach festival at Dadaepo Beach, with a sunset fireworks show, beach clubs, fountain play area and night market."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 20
  },
  {
    "slug": "muju-firefly",
    "name": "무주반딧불축제",
    "nameEn": "Muju Firefly Festival",
    "region": "전북 무주",
    "regionEn": "Muju, Jeonbuk",
    "season": "summer",
    "seasonKo": "여름",
    "months": "매년 8월 말~9월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 9월 4일(금)~12일(토) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "무주군 예체문화관",
    "address": "전북특별자치도 무주군 무주읍 한풍루로 326-17",
    "lat": 36.002341825,
    "lng": 127.6625749245,
    "fee": "무료 (일부유료)",
    "hours": "10:00~22:30",
    "organizer": "무주군 · (사)무주반딧불축제위원회",
    "phone": "063-324-2440",
    "homepage": "https://www.firefly.or.kr/",
    "cover": "/festivals/img/muju-firefly.jpg",
    "qrPng": "/festivals/qr/muju-firefly.png",
    "qrSvg": "/festivals/qr/muju-firefly.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "청정 무주에서 반딧불이 불빛을 만나는 생태 축제",
    "summary": [
      "천연기념물 반딧불이와 청정 자연환경을 주제로 한 대한민국 대표 환경 축제입니다. 매년 8월 말에서 9월 초, 무주 예체문화관 일원에서 열립니다.",
      "대표 프로그램 '반딧불이 신비탐사'는 반딧불이 서식지를 찾아가 자연 그대로의 빛을 관찰하는 무주만의 체험입니다. 방문 전 운영 일정과 예약 방법을 확인하세요."
    ],
    "highlights": [
      "반딧불이 신비탐사",
      "반딧불이 주제관",
      "반디키즈월드·반디별소풍",
      "남대천 생명플러스·물벼락페스티벌"
    ],
    "programs": [
      "메인프로그램 : 반딧불이신비탐사, 반딧불이주제관",
      "부대프로그램 : 반디키즈월드, 반디별소풍, 남대천생명플러스, 문화예술공연 등",
      "소비자 참여 프로그램 : 체험프로그램, 물벼락페스티벌, 각종 플리마켓 등"
    ],
    "transit": "무주버스터미널에서 예체문화관·행사장 방면 버스나 택시로 이동합니다. 대중교통 배차가 적어 귀가 시간을 미리 확인하세요.",
    "parking": "행사장 주변 주차장이 마련되어 있으나 신비탐사 출발 시간에는 차량이 몰릴 수 있습니다.",
    "facilities": "행사장 내 화장실·안내소·먹거리 부스가 있습니다. 반딧불이 탐사는 야간·산길 이동이므로 편한 신발과 손전등(불빛 최소화)이 필요합니다.",
    "rain": "비가 오면 반딧불이 신비탐사와 야간 프로그램이 취소·변경될 수 있습니다. 우천 시 운영 여부는 주최측 공지를 확인하세요.",
    "nearby": "무주 덕유산·향로산·반디랜드가 가깝고, 무주읍내 식당과 리조트·펜션 숙소가 있습니다. 생태 체험 특성상 조용한 숙소가 편합니다.",
    "faq": [
      {
        "q": "무주반딧불축제는 보통 언제 열리나요?",
        "a": "보통 8월 말에서 9월 초에 열립니다. 2026년에는 9월 4일~12일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "반딧불이 신비탐사는 예약이 필요한가요?",
        "a": "회차별 인원이 제한되어 사전 예약·접수 방식으로 운영됩니다. 예약 방법과 시간은 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Muju Firefly Festival",
      "summary": "An environmental festival in Muju centred on firefly watching trips, night walks and ecology programs in clean mountain nature."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 21
  },
  {
    "slug": "andong-mask-dance",
    "name": "안동국제탈춤페스티벌",
    "nameEn": "Andong Maskdance Festival",
    "region": "경북 안동",
    "regionEn": "Andong, Gyeongbuk",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 9월 말~10월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 9월 24일(목)~10월 4일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "중앙선 1942 안동역, 탈춤공원, 원도심 일원",
    "address": "경상북도 안동시 육사로 239 (운흥동)",
    "lat": 36.5597879985,
    "lng": 128.7307724581,
    "fee": "무료 (일부 체험 프로그램 및 탈춤공연장 공연 유료)",
    "hours": "10:00 ~ 22:00",
    "organizer": "한국정신문화재단",
    "phone": "054-840-3400",
    "homepage": "https://www.maskdance.com/2024/main.asp",
    "cover": "/festivals/img/andong-mask-dance.jpg",
    "qrPng": "/festivals/qr/andong-mask-dance.png",
    "qrSvg": "/festivals/qr/andong-mask-dance.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "유네스코 탈춤이 한자리에 모이는 가면의 축제",
    "summary": [
      "유네스코 인류무형문화유산으로 등재된 한국의 탈춤과 세계 여러 나라의 탈춤을 한자리에서 만나는 축제입니다. 안동역(중앙선 1942)·탈춤공원·원도심 일원에서 열립니다.",
      "국내외 탈춤공연, 마당극, 세계탈놀이경연대회, 대동난장과 거리 퍼레이드가 이어지고 탈 만들기·탈춤 따라배우기 등 체험도 운영됩니다. 입장은 무료입니다."
    ],
    "highlights": [
      "국내외 탈춤공연",
      "세계탈놀이경연대회·탈 탈랜트",
      "대동난장·거리 퍼레이드",
      "탈 만들기·탈춤 따라배우기"
    ],
    "programs": [
      "국·내외 탈춤공연 행사 - 유네스코 인류무형문화유산 '한국의 탈춤'으로 등재된 국내 탈춤공연단 참가 - 해외 탈춤공연단 참가",
      "마당극&창작극, 탈놀이단 공연",
      "세계탈놀이경연대회, 탈 탈랜트, 세계창작탈공모전, 탈춤그리기대회 등 경연행사",
      "대동난장, 거리 퍼레이드 등 시민 참여행사",
      "탈 만들기, 탈춤 따라배우기 등 각종 체험행사"
    ],
    "transit": "안동역에서 탈춤공원·원도심까지 도보 또는 버스로 이동합니다. 서울·청량리에서 중앙선 무궁화호·KTX-이음으로 안동역 접근이 가능합니다.",
    "parking": "탈춤공원·안동역 주변 주차장이 있으나 축제 기간 주말에는 혼잡할 수 있습니다. 안동역·시외버스터미널에서 도보로 이동하면 편합니다.",
    "facilities": "행사장 내 안내소·화장실·먹거리 장터·체험 부스가 마련됩니다. 안동원도심과 행사장을 오가는 일정을 짜면 좋습니다.",
    "rain": "비가 오면 야외 퍼레이드와 마당극 일부가 조정될 수 있습니다. 공연 시간표는 현장 안내와 주최측 공지를 확인하세요.",
    "nearby": "안동 하회마을·월영교·찜닭골목이 가깝고, 안동 시내 호텔·한옥 숙소가 있습니다. 안동찜닭과 간고등어를 함께 즐겨 보세요.",
    "faq": [
      {
        "q": "안동국제탈춤페스티벌은 보통 언제 열리나요?",
        "a": "보통 9월 말부터 10월 초까지 열립니다. 2026년에는 9월 24일~10월 4일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "탈춤 공연장은 유료인가요?",
        "a": "축제장 대부분은 무료로 즐길 수 있고, 일부 체험 프로그램과 탈춤공연장 공연은 유료일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Andong Maskdance Festival",
      "summary": "An autumn mask dance festival in Andong, bringing together Korean talchum (UNESCO intangible heritage) and mask dances from around the world."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 22
  },
  {
    "slug": "gwangju-chungjang",
    "name": "광주 추억의 충장축제",
    "nameEn": "Gwangju Chungjang Recollection Festival",
    "region": "광주 동구",
    "regionEn": "Dong-gu, Gwangju",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 7일(수)~11일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "금남로, 충장로, 5.18민주광장, 예술의거리 일원",
    "address": "전남광주통합특별시 동구 금남로3가",
    "lat": 35.150241,
    "lng": 126.91587,
    "fee": "무료",
    "hours": "14:00~22:00",
    "organizer": "전남광주통합특별시 동구, 광주특별시문화관광재단, 충장축제위원회",
    "phone": "062-608-4672",
    "homepage": "http://recollection.kr/index.php",
    "cover": "/festivals/img/gwangju-chungjang.jpg",
    "qrPng": "/festivals/qr/gwangju-chungjang.png",
    "qrSvg": "/festivals/qr/gwangju-chungjang.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "추억을 테마로 금남로와 충장로가 하나 되는 축제",
    "summary": [
      "광주 동구 충장로에서 시작된 광주 최대 규모의 '추억' 테마 축제입니다. 금남로, 충장로, 5·18민주광장, 예술의거리 일원에서 열립니다.",
      "개막쇼와 충장 퍼레이드, 추억의 노래 테마거리, 복싱대회, 광주 버스킹월드컵 등 세대가 함께 즐길 프로그램이 이어집니다. 대부분 무료입니다."
    ],
    "highlights": [
      "금남로 개막쇼·충장 퍼레이드",
      "추억의 노래 테마거리",
      "충장 발광 나이트·W 퍼레이드",
      "푸드트럭·광주 주먹밥 콘테스트"
    ],
    "programs": [
      "일자별 금남로 메인 프로그램 - 1일차 : 개막쇼 - 2일차 : 충장 꿈나무 축제, 젊음의 행진, 충장 발광 나이트 - 3일차 : K-뷰티&한복쇼, 아시아 컬처쇼, 충장 W(world) 퍼레이드 - 4일차 : 광주 주먹밥 콘테스트, 충장 K(korea) 퍼레이드, 충장 O(original) 퍼레이드 - 5일차 : 주민자치 페스티벌 본선, 충장 골든 퍼레이드, 폐막 퍼포먼스",
      "금남로 부대 프로그램 - 푸드트럭&힐링쉼터, 행정동 퍼레이드 상징물 전시, 복싱대회, 렛츠GO! 저스트 댄스! 등",
      "신서석로 프로그램 - 추억의 노래 테마거리, 추억 유랑단 등",
      "충장로 및 예술의 거리 프로그램 - 판판판(춤판,놀판,노래판), 인생 최고의 대로 등",
      "협력 행사 - 제5회 광주 버스킹월드컵 등"
    ],
    "transit": "광주 지하철 1호선 금남로4가역·금남로5가역에서 행사장으로 바로 이어집니다. 행사 기간 도심 도로가 통제될 수 있어 지하철이 편합니다.",
    "parking": "충장로·금남로 주변은 주차 공간이 적고 행사 기간 통제됩니다. 지하철 1호선을 이용하고 차는 외곽에 두세요.",
    "facilities": "행사장 주변에 안내소·화장실·상가 화장실이 있고, 먹거리 부스가 운영됩니다. 도심 축제라 식당·카페 선택지가 많습니다.",
    "rain": "비가 오면 퍼레이드와 야외 무대가 조정될 수 있습니다. 주최측 공지를 확인하세요.",
    "nearby": "광주 근대역사문화거리·양림동·5·18민주광장이 가깝고, 광주 시내 호텔·게스트하우스가 많습니다. 광주천 방면 카페가 모여 있습니다.",
    "faq": [
      {
        "q": "광주 추억의 충장축제는 보통 언제 열리나요?",
        "a": "보통 10월 초에 열립니다. 2026년에는 10월 7일~11일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 참여할 수 있으며 일부 체험·공연은 별도 안내가 있을 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Gwangju Chungjang Recollection Festival",
      "summary": "Gwangju's nostalgia-themed festival along Geumnam-ro and Chungjang-ro, with parades, night parties, food trucks and street performances."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 23
  },
  {
    "slug": "geumsan-ginseng",
    "name": "금산세계인삼축제",
    "nameEn": "Geumsan World Insam (Ginseng) Festival",
    "region": "충남 금산",
    "regionEn": "Geumsan, Chungnam",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 2일(금)~11일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "금산세계인삼엑스포 광장",
    "address": "충청남도 금산군 금산읍 인삼광장로 30",
    "lat": 36.1001535022,
    "lng": 127.5005221346,
    "fee": "입장료 무료 (일부유료 2,000원 ~ 5,000원)",
    "hours": "10:00 ~ 21:00",
    "organizer": "금산군 · 금산문화관광축제재단",
    "phone": "041-750-2316",
    "homepage": "https://www.insamfestival.co.kr",
    "cover": "/festivals/img/geumsan-ginseng.jpg",
    "qrPng": "/festivals/qr/geumsan-ginseng.png",
    "qrSvg": "/festivals/qr/geumsan-ginseng.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "1,500년 인삼의 본고장 금산에서 즐기는 가을 축제",
    "summary": [
      "1,500여 년의 인삼 역사가 깃든 충남 금산에서 열리는 산업형 축제입니다. 금산세계인삼엑스포 광장에서 인삼캐기 체험과 홍삼팩 마사지·홍삼족욕이 운영됩니다.",
      "국제인삼교역전, 전통인삼문화체험, 야간 드론 라이팅쇼와 인삼 요리·약초 건강 음식도 함께 즐길 수 있습니다. 입장은 무료이고 일부 체험만 유료입니다."
    ],
    "highlights": [
      "인삼캐기체험·홍삼족욕",
      "국제인삼교역전·인삼왕 선발대회",
      "인삼제전·야간 드론 라이트쇼",
      "인삼 민속촌·가족 전통놀이"
    ],
    "programs": [
      "메인프로그램 : 인삼캐기체험여행, 홍삼족욕체험 등",
      "부대프로그램 : 인삼왕 선발대회, 인삼제전, 야간 드론 라이팅 쇼",
      "소비자 참여 프로그램 : 금산인삼아트체험, 금산인삼 민속촌, 가족전통놀이 체험 등"
    ],
    "transit": "금산버스터미널에서 금산세계인삼엑스포 광장까지 버스나 택시로 이동합니다. 대전·전주 방면 시외버스로 접근하기 편합니다.",
    "parking": "엑스포 광장 주변 주차장이 마련되어 있으나 축제 기간 주말에는 혼잡할 수 있습니다. 임시주차장·셔틀 여부는 주최측 공지를 확인하세요.",
    "facilities": "행사장 내 안내소·화장실·먹거리 부스·판매장이 있습니다. 족욕·마사지 체험 참여 시 작은 수건이 있으면 편합니다.",
    "rain": "비가 오면 야외 체험과 드론쇼가 조정될 수 있습니다. 주최측 공지를 확인하세요.",
    "nearby": "금산 대둔산·인삼 유통센터·금산 시내 식당이 가깝고, 금산읍내 숙소를 이용할 수 있습니다. 인삼·홍삼 제품을 기념품으로 사기 좋습니다.",
    "faq": [
      {
        "q": "금산세계인삼축제는 보통 언제 열리나요?",
        "a": "보통 10월 초에 열립니다. 2026년에는 10월 2일~11일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "체험 요금은 얼마인가요?",
        "a": "입장료는 무료이고 일부 유료 체험은 2,000원~5,000원 선으로 운영되었습니다(2026년 기준). 2027년 요금은 달라질 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Geumsan World Insam (Ginseng) Festival",
      "summary": "An autumn ginseng festival in Geumsan, Korea's ginseng hometown, with harvesting experiences, red ginseng baths and international trade exhibitions."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 24
  },
  {
    "slug": "gimje-horizon",
    "name": "김제지평선축제",
    "nameEn": "Gimje Horizon Festival",
    "region": "전북 김제",
    "regionEn": "Gimje, Jeonbuk",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 1일(목)~5일(월) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "김제시 일원(벽골제 중심)",
    "address": "전북특별자치도 김제시 부량면 벽골제로 442",
    "lat": 35.7540218787,
    "lng": 126.8522718951,
    "fee": "무료 (일부 유료)",
    "hours": "09:00 ~ 21:00",
    "organizer": "김제시 · (사)김제시지평선축제제전위원회",
    "phone": "063-540-3172",
    "homepage": "http://festival.gimje.go.kr/",
    "cover": "/festivals/img/gimje-horizon.jpg",
    "qrPng": "/festivals/qr/gimje-horizon.png",
    "qrSvg": "/festivals/qr/gimje-horizon.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "벽골제 황금 들판에서 이어지는 전통 농경문화",
    "summary": [
      "우리나라 최고·최대 수리시설인 벽골제를 중심으로 열리는 전통 농경문화 축제입니다. 드넓은 황금 들판과 지평선을 배경으로 전국 농악경연대회가 펼쳐집니다.",
      "아궁이 쌀밥 짓기, 메뚜기 잡기, 벼 베기·탈곡 체험과 쌍룡놀이·입석 줄다리기 등 전통 민속행사에 직접 참여할 수 있습니다. 입장은 무료입니다."
    ],
    "highlights": [
      "대통령배 전국 농악 경연대회",
      "벽골제 전설 쌍룡놀이",
      "풍년기원 입석줄다리기",
      "아궁이 쌀밥·벼 베기 농경체험"
    ],
    "programs": [
      "메인 프로그램 - 대통령배 지평선 전국 농악 경연대회 : 전국 축제 경연대회 중 유일한 대통령배 경연대회로 전국 지역 농악을 대표하는 팀들이 참가하여 우리 전통 농악의 진수를 느낄 수 있는 대회 - 벽골제 전설 쌍용놀이 : 김제지평선축제 주무대인 벽골제에 얽힌 쌍룡 설화를 바탕으로 상황극 퍼포먼스 연출과 함께 김제시 부량면 주민들이 참여하여 진행되는 대표 전통행사 문화…",
      "체험프로그램 - 대지아트 짚라인 체험 : 벽골제에 조성된 대규모 대지아트(논 체험장) 위를 가로지르는 이색 레저스포츠 체험 - 아궁이 쌀밥 짓기 : 가족과 함께 소형 아궁이에서 직접 가마솥밥을 지어 먹는 체험 - 지평선 연날리기: 전국 최대 규모의 연날리기 프로젝트로 다양한 연을 동시에 날려보는 프로그램",
      "부대 프로그램 - LED 대지아트: 한복을 입은 싸리콩이가 지평선의 풍섬함과 정겨움을 담아 맞이하는 모습을 표현한 대지아트에 축제의 주제에 부합하는 조명을 설치해 야간경관 조성 - 싸리콩이 곤포 아트전: 축제의 감성을 보여줄 수 있는 곤포 아트전으로 싸리콩이 캐릭터부터 인기 캐릭터들까지 다양한 그림들 전시 - 지평선 파이널 판타지쇼: 화려한 축제의 밤과 대규모 야간 볼…",
      "기타(먹거리 등) - 지역특화음식 부스 : 읍면동 대표 음식뿐만 아니라, 지역 축제의 부실 먹거리를 근절하기 위한 김제 대표 맛집 선정 프로젝트 '맛보자고 컴페티션'을 통해 선정된 관내 대표음식점 음식 판매 - 지평선 마중거리 : 젊은 층이 즐길 수 있는 간식 판매 부스 운영 - 농특산품 직거래장터 : 김제에서 생산된 농축수산물 원물 및 가공품, 특산품 등 판매"
    ],
    "transit": "김제역(전라선 KTX·무궁화호)에서 벽골제 방면 버스나 택시로 이동합니다. 대중교통 배차가 적어 차량이나 택시를 권합니다.",
    "parking": "벽골제 주변 주차장이 마련되어 있으나 축제 기간 주말에는 차량이 몰릴 수 있습니다. 주차 요금과 셔틀 여부는 주최측 공지를 확인하세요.",
    "facilities": "행사장 내 안내소·화장실·먹거리 장터·체험 부스가 운영됩니다. 들판 바람이 차가울 수 있어 겉옷을 템에 준비하세요.",
    "rain": "비가 오면 농경 체험과 무대 공연이 조정될 수 있습니다. 주최측 공지를 확인하세요.",
    "nearby": "벽골제 유적지·김제 시내 식당(지평선 쌀밥)과 모악산 방면 숙소가 가깝습니다. 인근 전주까지 차로 30분 남짓 거리입니다.",
    "faq": [
      {
        "q": "김제지평선축제는 보통 언제 열리나요?",
        "a": "보통 10월 초에 열립니다. 2026년에는 10월 1일~5일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "농경 체험은 누구나 참여할 수 있나요?",
        "a": "현장 접수로 참여할 수 있는 프로그램이 많습니다. 일부 체험은 인원 제한이 있으니 현장 안내를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Gimje Horizon Festival",
      "summary": "A traditional agricultural culture festival at Byeokgolje reservoir in Gimje, featuring national nongak contests and harvest experiences."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 25
  },
  {
    "slug": "hampyeong-chrysanthemum",
    "name": "대한민국 국향대전",
    "nameEn": "Korea Chrysanthemum Festival (Hampyeong)",
    "region": "전남 함평",
    "regionEn": "Hampyeong, Jeonnam",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 말~11월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 23일(금)~11월 8일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "함평 엑스포공원 일원",
    "address": "전남광주통합특별시 함평군 함평읍 곤재로 27",
    "lat": 35.0561887483,
    "lng": 126.5199494216,
    "fee": "유료",
    "hours": "09:00~18:00",
    "organizer": "함평군 · 함평축제관광재단",
    "phone": "061-320-2247",
    "homepage": "https://www.hpftf.or.kr/",
    "cover": "/festivals/img/hampyeong-chrysanthemum.jpg",
    "qrPng": "/festivals/qr/hampyeong-chrysanthemum.png",
    "qrSvg": "/festivals/qr/hampyeong-chrysanthemum.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "함평 엑스포공원을 물들이는 가을 국화",
    "summary": [
      "함평 엑스포공원 일원에서 열리는 가을 국화 축제입니다. '신화의 국화동산'을 주제로 대형 국화 기획작품과 국화 분재가 전시됩니다.",
      "국향 가을음악회, 브라스밴드 거리공연, 국화 공예품 만들기, 국화랜드 탈출 체험 등 문화·체험 프로그램이 함께 운영됩니다. 입장료가 있는 유료 축제입니다."
    ],
    "highlights": [
      "대형 국화 기획작품·분재 전시",
      "국향 가을음악회·브라스밴드",
      "국화 공예품 만들기·국화 공주옷",
      "국화랜드 탈출 체험"
    ],
    "programs": [
      "공연 - 국향 가을음악회, 브라스밴드 거리공연 행진, 제2회 끼스타를 찾아라",
      "프로그램 - 국화랜드 탈출체험, 국화 DAY in 함평, 국화 공주옷 입기,국화 공예품 만들기 프로그램 습지정거장 전기카트 체험 등",
      "판매부스 - 농특산품 판매장, 수공예품 판매장, 먹거리장터, 과일홍보관, 국화분재판매장, 황박이&뽐비 팝업스토어",
      "기타 - 유모차∙휠체어 대여소, 식물판매소"
    ],
    "transit": "함평역·함평버스터미널에서 엑스포공원까지 도보 또는 택시로 이동합니다. 호남선 열차와 광주·무안 방면 버스로 접근할 수 있습니다.",
    "parking": "함평엑스포공원 주차장이 마련되어 있으나 축제 기간 주말에는 차량이 몰릴 수 있습니다.",
    "facilities": "엑스포공원 내 화장실·수유실·식당·안내소·농특산물 판매장이 있습니다. 가을 야외 전시인 만큼 겉옷을 챙기세요.",
    "rain": "비·바람이 오면 국화 전시 일부가 손상될 수 있고 야외 공연이 변경될 수 있습니다. 주최측 공지를 확인하세요.",
    "nearby": "함평자연생태공원·함평천지전통시장·함평읍 식당과 숙소가 가깝습니다. 국화 분재를 기념품으로 사기 좋습니다.",
    "faq": [
      {
        "q": "대한민국 국향대전은 보통 언제 열리나요?",
        "a": "보통 10월 말부터 11월 초까지 열립니다. 2026년에는 10월 23일~11월 8일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "네, 유료 축제입니다. 요금과 할인 대상은 주최측 공지에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Korea Chrysanthemum Festival (Hampyeong)",
      "summary": "An autumn chrysanthemum festival at Hampyeong Expo Park, with large floral sculptures, bonsai displays and music performances."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 26
  },
  {
    "slug": "mungyeong-apple",
    "name": "문경사과축제",
    "nameEn": "Mungyeong Apple Festival",
    "region": "경북 문경",
    "regionEn": "Mungyeong, Gyeongbuk",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 중순~말",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 17일(토)~11월 1일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "문경새재도립공원 일원",
    "address": "경상북도 문경시 문경읍 새재로 932",
    "lat": 36.7616034611,
    "lng": 128.0769891081,
    "fee": "무료",
    "hours": "09:00 ~ 18:00",
    "organizer": "문경시, 문경사과축제추진위원회 · 문경관광공사",
    "phone": "054-571-7677",
    "homepage": "https://www.mgapple.or.kr/",
    "cover": "/festivals/img/mungyeong-apple.jpg",
    "qrPng": "/festivals/qr/mungyeong-apple.png",
    "qrSvg": "/festivals/qr/mungyeong-apple.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "문경새재 아래에서 만나는 꿀사과의 가을",
    "summary": [
      "일교차가 큰 중산간 지역에서 재배되어 당도가 높은 문경사과를 주제로 한 축제입니다. 문경새재도립공원 일원에서 열립니다.",
      "사과 특판부스와 농특산물 판매, 사과따기 농장체험, 사과 종이모자 만들기 등 체험이 운영됩니다. 입장은 무료입니다."
    ],
    "highlights": [
      "문경사과 특판부스·시식",
      "사과따기 농장체험",
      "농특산물 판매부스",
      "애플데이·사과 나눔행사"
    ],
    "programs": [
      "공식행사 - 개막식 축하공연",
      "특판행사 - 문경사과 특판부스, 농특산물 판매부스",
      "체험행사 - 사과따기 농장체험, 나무놀이터 체험, 애플스티커 타투, 사과 종이모자 만들기, 콘홀 던지기 체험 등",
      "특별행사 - 사과나눔행사, 애플데이 등"
    ],
    "transit": "문경점촌역·문경버스터미널에서 문경새재 방면 버스나 택시로 이동합니다. 대중교통 배차가 적을 수 있어 시간표를 확인하세요.",
    "parking": "문경새재도립공원 주차장이 있으나 주말에는 혼잡할 수 있습니다. 주차 요금과 셔틀 여부는 주최측 공지를 확인하세요.",
    "facilities": "행사장 내 화장실·먹거리 부스·판매장이 있습니다. 사과 따기 체험은 농장별 운영 시간 확인이 필요합니다.",
    "rain": "비가 오면 사과따기 체험과 야외 행사가 조정될 수 있습니다. 주최측 공지를 확인하세요.",
    "nearby": "문경새재·오미자 테마터널·문경시내 식당(약돌돼지·사과 요리)과 숙소가 가깝습니다. 사과·사과가공품을 기념품으로 사기 좋습니다.",
    "faq": [
      {
        "q": "문경사과축제는 보통 언제 열리나요?",
        "a": "보통 10월 중순부터 말까지 열립니다. 2026년에는 10월 17일~11월 1일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "사과따기 체험은 예약이 필요한가요?",
        "a": "농장별로 현장 접수·예약 방식이 다릅니다. 방문 전 주최측 공지나 농장 안내를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Mungyeong Apple Festival",
      "summary": "An autumn apple festival at Mungyeong Saejae Provincial Park, with apple picking, tastings and local produce sales."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 27
  },
  {
    "slug": "baekje-culture",
    "name": "백제문화제",
    "nameEn": "Baekje Cultural Festival",
    "region": "충남 부여·공주",
    "regionEn": "Buyeo & Gongju, Chungnam",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 3일(토)~11일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "부여 시가지 일원(정림사지, 석탑로, 관북리유적), 공주 (공주 금강신관공원, 미르섬, 공산성, 왕도심 일원)",
    "address": "충청남도 부여군 부여읍 정림로 83",
    "lat": 36.2790252706,
    "lng": 126.9128806392,
    "fee": "무료",
    "hours": "부여 10:00~22:00, 공주 11:00~22:00",
    "organizer": "부여군, 공주시 · 백제문화재단, 공주시 백제문화선양위원회, (재)공주문화관광재단",
    "phone": "041-837-2517(부여), 041-840-8403(공주)",
    "homepage": "https://www.baekjeculturalfestival.kr/",
    "cover": "/festivals/img/baekje-culture.jpg",
    "qrPng": "/festivals/qr/baekje-culture.png",
    "qrSvg": "/festivals/qr/baekje-culture.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "아름다운 백제, 빛나는 사비로 돌아온 72회 역사 축제",
    "summary": [
      "1955년 부여 백제대제에서 출발한 대한민국 대표 역사문화축제입니다. 부여 시가지(정림사지·석탑로·관북리유적)와 공주(금강신관공원·미르섬·공산성) 일원에서 열립니다.",
      "백제역사문화행렬, 야간 퍼레이드, 사비천도선포식, 정림사지를 배경으로 한 미디어 연출과 어린이 체험 프로그램 등 7개 분야 40여 개 프로그램이 운영됩니다."
    ],
    "highlights": [
      "사비천도선포식·백제역사문화행렬",
      "백제문화 나이트 퍼레이드",
      "빛으로 빚은 백제야(정림사지)",
      "사비어린이왕국·주제전시관"
    ],
    "programs": [
      "[부여 백제문화제]",
      "대표프로그램 - 개폐막식 : 개폐막공식, 축하공연 - 사비천도선포식 : 사비 천도의 당위성 선포와 대규모 천도행렬 연출, 정도고유제, 축하공연 - 주제공연 : 아름다운 백제 빛나는 사비, 72주년 백제문화제 주제공연 - 주제전시관(백제인의 기약) : 시간의 문을 열어 백제로 떠나는 여정",
      "메인프로그램 - 백제역사문화행렬 - 백제문화 나이트 퍼레이드 : 도심지 야간행렬 퍼포먼스 - 사비어린이왕국 : 어린이 놀이터 및 백제 역사를 테마로 한 체험 프로그램 - 빛으로 빚은 백제야(夜) : 정림사지를 배경으로 한 미디어아트",
      "제례 - 고천제 - 제·불전 11종 : 백제혼불채화(고천제) 및 제·불전 10종",
      "공연프로그램 - 문화예술공연 - 사비백제토크콘서트 등 8개 프로그램"
    ],
    "transit": "부여·공주 두 지역에서 열려 대전·서울·전주 방면 시외버스로 접근한 뒤 지역 간 이동이 필요합니다. 부여와 공주를 잇는 시내·시외버스 운행 시간을 확인하세요.",
    "parking": "부여 정림사지·공주 금강신관공원 주변 주차장이 있으나 축제 기간 주말에는 혼잡합니다. 시가지 행사는 도보 이동을 추천합니다.",
    "facilities": "행사장 내 안내소·화장실·먹거리 부스가 마련됩니다. 부여와 공주 일정을 나눠 둘러보면 하루에 무리하지 않습니다.",
    "rain": "비가 오면 야간 퍼레이드와 야외 미디어 연출이 조정될 수 있습니다. 주최측 공지로 시간표를 확인하세요.",
    "nearby": "부여 정림사지·부소산성·궁남지, 공주 공산성·무령왕릉이 가깝고, 부여·공주 시내 식당과 숙소를 이용할 수 있습니다.",
    "faq": [
      {
        "q": "백제문화제는 보통 언제 열리나요?",
        "a": "보통 10월 초에 열립니다. 2026년에는 10월 3일~11일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "부여와 공주 중 어디서 열리나요?",
        "a": "두 지역에서 함께 열립니다. 주요 프로그램은 지역별로 나뉘어 있으니 주최측 공지에서 장소별 일정을 확인하세요."
      }
    ],
    "en": {
      "tagline": "Baekje Cultural Festival",
      "summary": "A historic cultural festival in Buyeo and Gongju celebrating the Baekje Kingdom, with royal parades, night media shows and history programs."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 28
  },
  {
    "slug": "suwon-hwaseong",
    "name": "수원화성문화제",
    "nameEn": "Suwon Hwaseong Cultural Festival",
    "region": "경기 수원",
    "regionEn": "Suwon, Gyeonggi",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 초",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 4일(일)~11일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "수원화성 일원",
    "address": "경기도 수원시 팔달구 정조로 825 (남창동)",
    "lat": 37.2818820192,
    "lng": 127.0143944638,
    "fee": "무료(일부 사전예약 프로그램의 경우 유료)",
    "hours": "12:00~21:00",
    "organizer": "수원시, 수원화성문화제 추진위원회, 수원문화재단",
    "phone": "031-5191-3647",
    "homepage": "https://shfestival.com/",
    "cover": "/festivals/img/suwon-hwaseong.jpg",
    "qrPng": "/festivals/qr/suwon-hwaseong.png",
    "qrSvg": "/festivals/qr/suwon-hwaseong.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "정조대왕 능행차가 되살아나는 화성 행궁의 가을",
    "summary": [
      "1795년 정조대왕의 8일간 화성 행행을 현대적으로 풀어낸 수원 대표 종합문화예술축제입니다. 유네스코 세계유산 수원화성과 화성행궁 일원에서 펼쳐집니다.",
      "국내 최대 규모의 왕실 퍼레이드인 정조대왕 능행차를 비롯해 주제공연, 수상퍼포먼스, 시민참여 체험과 야간 공연이 이어집니다. 무료로 즐길 수 있습니다."
    ],
    "highlights": [
      "정조대왕 능행차 퍼레이드",
      "주제공연 야조·수상퍼포먼스 선유몽",
      "행궁야화·수원화성 야간 경관",
      "시민도화서·축성놀이터 체험"
    ],
    "programs": [
      "주요프로그램 : 주제공연 '수원 판타지 - 야조', 수상퍼포먼스 '선유몽', 시간여행_그날:행궁야화, 시민의 위대한 건축 '화홍'",
      "체험/참여프로그램 : 시민도화서, 별시날, 양로연, 수원가마레이스, 新낙성연[가면무도회], 축성놀이터 등",
      "글로벌빌리지 : 외국인 전용 라운지, 전통 놀이 및 다과 체험 - 정조대왕 능행차 : (",
      "(일)) 기록유산 「원행을묘정리의궤」를 기반으로 재현하는 ‘을묘년 화성원행’ 이라고도 불리는 정조대왕 능행차는 정조대왕이 어머니 혜경궁 홍씨의 회갑을 기념하기 위해 을묘년(1795년)에 윤 2월 9일부터 16일까지 총 8일간 진행 한 대규모 왕의 행행(行幸)을 현대에 맞춰 재현 한 국내최대 왕실 퍼레이드이다. 축제장 내 먹거리 부스가 없으므로 인근 지역 식당 이용 바랍니다."
    ],
    "transit": "수원역에서 화성행궁·팔달문 방면 버스나 택시로 이동합니다. 수원화성 둘레길을 따라 도보로 돌아보는 코스도 좋습니다.",
    "parking": "행궁광장·수원화성 주변 주차장이 있으나 축제 기간에는 혼잡합니다. 수원역 쪽에 차를 두고 대중교통으로 이동하는 방법을 권합니다.",
    "facilities": "행궁광장 주변에 안내소·화장실·먹거리 부스가 마련됩니다. 성곽 주변 산책로가 있어 편한 신발이 필요합니다.",
    "rain": "비가 오면 야외 퍼레이드와 수상 공연이 연기·축소될 수 있습니다. 주최측 공지에서 시간표를 확인하세요.",
    "nearby": "수원화성·화성행궁·행리단길·통닭거리가 가깝고, 수원시내 호텔·한옥 숙소가 있습니다.",
    "faq": [
      {
        "q": "수원화성문화제는 보통 언제 열리나요?",
        "a": "보통 10월 첫째·둘째 주에 열립니다. 2026년에는 10월 4일~11일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "정조대왕 능행차는 언제 볼 수 있나요?",
        "a": "축제 기간 중 하루에 걸쳐 수원화성 일원에서 진행됩니다. 정확한 날짜와 구간은 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Suwon Hwaseong Cultural Festival",
      "summary": "A cultural festival in Suwon Hwaseong Fortress recreating King Jeongjo's royal procession, with night performances and traditional experiences."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 29
  },
  {
    "slug": "ulsan-whale",
    "name": "울산고래축제",
    "nameEn": "Ulsan Whale Festival",
    "region": "울산 남구",
    "regionEn": "Nam-gu, Ulsan",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월 중순",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 15일(목)~18일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "장생포 고래문화특구",
    "address": "울산광역시 남구 장생포고래로 244 (매암동)",
    "lat": 35.503161519,
    "lng": 129.3808069186,
    "fee": "무료",
    "hours": "10:00~21:00",
    "organizer": "울산광역시 남구청 · 고래문화재단",
    "phone": "052-270-9324",
    "homepage": "https://www.ulsanwhale.com/",
    "cover": "/festivals/img/ulsan-whale.jpg",
    "qrPng": "/festivals/qr/ulsan-whale.png",
    "qrSvg": "/festivals/qr/ulsan-whale.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "장생포 고래문화특구에서 만나는 고래와의 초대",
    "summary": [
      "과거 포경의 중심지였던 장생포가 고래와 공존하는 생태도시로 변한 이야기를 담은 축제입니다. 장생포 고래문화특구 일원에서 열립니다.",
      "개·폐막식과 스페셜 불꽃쇼, 고래 퍼레이드, 300인 시민대합창, 고래나라 키즈페스타와 AR 미디어 체험이 운영됩니다. 입장은 무료입니다."
    ],
    "highlights": [
      "고래 퍼레이드·스페셜 불꽃쇼",
      "300인 시민대합창·오케스트라 협연",
      "고래나라 키즈페스타",
      "고래의 시간 아카이브 전시·AR 체험"
    ],
    "programs": [
      "공식행사 및 대표 프로그램 - 개막식 및 개막 주제공연 - 300인 시민대합창 (울산, 아름다운 강산) - 스페셜 불꽃쇼 고래 퍼레이드 (30주년 상징 퍼레이드) - 폐막식 및 시상식",
      "공연 프로그램 - 야간 파티 공연 'Hello 30, Sparkle Tonight!' - 오케스트라 협연 공연 'WAVE CONCERT' - 고래나라 키즈페스타 (어린이 오전 특화 무대) - 뮤지컬 플레이 (갈라 콘서트) - 세계민속공연 in 고래축제 - 울산 예술단체 초청공연 (국악, 전통무용, 타악, 시니어모델 런웨이, 청소년 오케스트라 등) - 새우마당 공연 (웨…",
      "경연 및 시민 참여 이벤트 - 고래가족 댄싱스타 (가족 댄스 경연) - 고래 가족가요제 30 - 도전! 고래 라이더 챌린지 (탑승·기록 도전 체험) - 소원고래 프로젝트 (시민 참여형 소원지 완성 및 포토존) - 고래등 만들기 (고래등 공방 체험) - 고래탐험대 패밀리 투어 (5개 미션 스탬프 투어) - 현장 참여 이벤트 (고래 랜덤 플레이 댄스, Whale-lympi…",
      "미래형 & 전시·기념 콘텐츠 - 고래의 꿈 AI존 미래형 체험 (AR 미션 콘텐츠 '고래를 찾아라', 고래 인터랙티브 체험존, 미래 고래연구소) - 30주년 기념 아카이브 전시 '고래의 시간' (장생포문화창고)",
      "연계·상생 및 먹거리/부대행사 - 태화강역 환승형 웰컴 게이트 (환영공연, 셔틀 안내) - 먹거리 존 '고래밥상' (관내 자생단체 및 지역 맛집 다회용기 운영) - 푸드트럭존 및 치맥존 - 고래 플리마켓 (지역 창작자·소상공인 전용 마켓) - 연계 관광 시설 (고래바다여행선, 고래생태체험관, 고래박물관, 웨일즈 판타지움, 장생포문화창고, 장생포라이트, 웨일즈 스윙/카트 등)"
    ],
    "transit": "울산 지하철 1호선(동해선) 태화강역 광장에 환승형 웰컴 게이트가 운영되어 장생포 방면 셔틀·버스로 이동하기 편합니다(TourAPI 안내 기준). 시내버스와 연계도 확인하세요.",
    "parking": "장생포 고래문화특구 주변 주차장이 있으나 행사 기간에는 혼잡할 수 있습니다. 태화강역 웰컴 게이트를 이용하면 주차 부담을 줄일 수 있습니다.",
    "facilities": "고래박물관·고래생태체험관·화장실·먹거리 부스가 있어 가족 단위 방문에 편합니다. 야간 공연 시간대에는 겉옷을 준비하세요.",
    "rain": "비가 오면 야외 퍼레이드와 불꽃쇼가 조정될 수 있습니다. 고래박물관 등 실내 시설은 함께 둘러보기 좋습니다.",
    "nearby": "장생포 고래박물관·고래생태체험관·울산대공원이 가깝고, 울산 시내 호텔·숙소가 있습니다. 고래 문화거리 식당에서 만날 수 있는 고래밥·해산물 요리도 인기입니다.",
    "faq": [
      {
        "q": "울산고래축제는 보통 언제 열리나요?",
        "a": "보통 10월 중순에 열립니다. 2026년에는 10월 15일~18일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 참여할 수 있으며 일부 체험 프로그램은 별도 요금일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Ulsan Whale Festival",
      "summary": "An autumn whale festival in Ulsan's Jangsaengpo Whale Culture District, with parades, fireworks, a children's festa and museum exhibitions."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 30
  },
  {
    "slug": "jinju-namgang-lantern",
    "name": "진주남강유등축제",
    "nameEn": "Jinju Namgang Yudeung (Lantern) Festival",
    "region": "경남 진주",
    "regionEn": "Jinju, Gyeongnam",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 10월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 10월 3일(토)~18일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "진주성 및 진주 남강 일원",
    "address": "경상남도 진주시 남강로 626 (본성동)",
    "lat": 35.1904937892,
    "lng": 128.0800831631,
    "fee": "무료",
    "hours": "13:00~23:00",
    "organizer": "진주시·(재)진주문화예술재단 · 진주남강유등축제 제전위원회",
    "phone": "055-761-9111",
    "homepage": "https://yudeung.com/",
    "cover": "/festivals/img/jinju-namgang-lantern.jpg",
    "qrPng": "/festivals/qr/jinju-namgang-lantern.png",
    "qrSvg": "/festivals/qr/jinju-namgang-lantern.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "남강 위로 떠오른 빛과 평화의 유등",
    "summary": [
      "임진왜란 진주성 전투 당시 남강에 등불을 띄워 군사 신호를 보낸 데서 유래한 유등 축제입니다. 진주성과 진주 남강 일원에서 수상등과 육상등이 펼쳐집니다.",
      "드론라이트쇼·불꽃놀이, 사랑다리 건너기, 소망등 달기·띄우기, 스탬프 트레저 투어 등이 운영됩니다. 대부분 무료로 즐길 수 있습니다."
    ],
    "highlights": [
      "남강 수상등·진주성 육상등 전시",
      "드론라이트쇼·불꽃놀이",
      "사랑다리 건너기·소망등 띄우기",
      "유등 골든벨·진주성 역사 미션투어"
    ],
    "programs": [
      "메인프로그램 - 수상등 및 육상등 전시, 드론라이트 쇼, 불꽃놀이",
      "부대프로그램 - 남가람 어울마당 및 박물관 문화체험, 버스킹공연, 유등 골든벨",
      "소비자 참여 프로그램 - 사랑다리 건너기 체험, 소망등 달기 체험, 소망등 띄우기 체험, 스탬프 트레저 투어, 유등도슨트, 시민참여등 만들기 체험",
      "기타 내용 - 유등과 함께하는 시인들, 진주성 역사 미션투어, 유등라디오"
    ],
    "transit": "진주역·진주시외버스터미널에서 진주성·남강 방면 버스나 택시로 이동합니다. 축제 기간 남강 주변은 차량 통제와 정체가 있을 수 있습니다.",
    "parking": "진주성 주변 주차장이 있으나 축제 기간 저녁에는 조기 만차됩니다. 시내에 차를 두고 도보로 이동하는 편이 좋습니다.",
    "facilities": "행사장 내 안내소·화장실·먹거리 부스가 마련됩니다. 야간 남강 바람이 차가울 수 있어 겉옷을 챙기세요.",
    "rain": "비가 오면 수상등 일부가 점등되지 않거나 드론쇼가 취소될 수 있습니다. 주최측 공지로 운영 여부를 확인하세요.",
    "nearby": "진주성·촉석루·진주 중앙시장(진주냉면·비빔밥)이 가깝고, 진주 시내 호텔·숙소가 있습니다. 축제 주말 숙소는 미리 예약하세요.",
    "faq": [
      {
        "q": "진주남강유등축제는 보통 언제 열리나요?",
        "a": "보통 10월 초부터 중순까지 열립니다. 2026년에는 10월 3일~18일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 관람할 수 있으며 일부 체험 프로그램은 별도 요금일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Jinju Namgang Yudeung (Lantern) Festival",
      "summary": "A lantern festival on the Namgang River in Jinju, with thousands of floating and land lanterns, drone light shows and fireworks."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 31
  },
  {
    "slug": "busan-fireworks",
    "name": "부산불꽃축제",
    "nameEn": "Busan Fireworks Festival",
    "region": "부산 수영",
    "regionEn": "Suyeong, Busan",
    "season": "autumn",
    "seasonKo": "가을",
    "months": "매년 11월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 11월 7일(토) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "광안리해수욕장, 해운대, 이기대 일원",
    "address": "부산광역시 수영구 광안해변로 219 (광안동)",
    "lat": 35.1537727886,
    "lng": 129.1185199367,
    "fee": "유료",
    "hours": "13:00 ~ 20:00",
    "organizer": "부산광역시 · (사)부산축제조직위원회",
    "phone": "051-713-5000",
    "homepage": "https://busanfireworks.com/",
    "cover": "/festivals/img/busan-fireworks.jpg",
    "qrPng": "/festivals/qr/busan-fireworks.png",
    "qrSvg": "/festivals/qr/busan-fireworks.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "광안대교와 광안리 밤바다를 수놓는 불꽃쇼",
    "summary": [
      "광안리해수욕장과 광안대교 일대에서 열리는 대한민국 대표 해상 멀티미디어 불꽃 축제입니다. 2005년 APEC 정상회의 기념 불꽃쇼에서 시작해 매년 가을 부산을 대표하는 행사로 자리 잡았습니다.",
      "광안대교 조명과 음악이 어우러진 해상 불꽃쇼가 펼쳐지고, 사전 행사로 블랙이글스 공연과 버스킹·체험 행사가 운영됩니다. 유료 좌석과 무료 관람 구역이 있습니다."
    ],
    "highlights": [
      "광안대교 해상 멀티미디어 불꽃쇼",
      "해외 초청 불꽃쇼·부산 멀티불꽃쇼",
      "공군 블랙이글스 사전 공연",
      "체험·포토존·버스킹"
    ],
    "programs": [
      "사전행사 : 공군 블랙이글스 공연, 체험 & 참여행사(스크래치북, 초크아트, 포토존 등), 공연(버스킹)",
      "메인 프로그램 : 해외초청불꽃쇼, 부산멀티불꽃쇼"
    ],
    "transit": "부산 지하철 2호선 광안역, 금련산역에서 광안리해변까지 도보로 이동합니다. 불꽃쇼 당일 저녁에는 도로 통제와 인파가 극심하므로 지하철을 권합니다.",
    "parking": "광안리 주변 주차장은 축제 당일 사실상 이용이 어렵습니다. 광안역·금련산역 주변 외곽에 차를 두고 지하철로 이동하세요.",
    "facilities": "해변 주변 화장실·편의점·안내소가 있지만 인파가 몰려 대기 시간이 깁니다. 유료 좌석은 사전 예매가 필요합니다.",
    "rain": "강풍·우천 시 불꽃 발사가 연기되거나 취소될 수 있습니다. 기상 특보와 주최측 공지를 반드시 확인하세요.",
    "nearby": "광안리 카페·식당가, 민락수변공원과 해운대·남포동 방향 숙소가 있습니다. 불꽃축제 주말 숙소는 몇 달 전부터 마감되는 곳이 많습니다.",
    "faq": [
      {
        "q": "부산불꽃축제는 보통 언제 열리나요?",
        "a": "보통 11월 첫째·둘째 주 토요일에 열립니다. 2026년에는 11월 7일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "유료 좌석은 어떻게 예매하나요?",
        "a": "2026년 기준 얼리버드 S석 56,000원, S석 70,000원, R석 100,000원이었습니다. 예매처와 요금은 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Busan Fireworks Festival",
      "summary": "A huge autumn fireworks show over Gwangandaegyo Bridge and Gwangalli Beach in Busan, with media lighting, music and air show."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 32
  },
  {
    "slug": "ganjeolgot-sunrise",
    "name": "간절곶 해맞이",
    "nameEn": "Ganjeolgot Sunrise Festival",
    "region": "울산 울주",
    "regionEn": "Ulju, Ulsan",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 12월 31일~1월 1일",
    "dates2027": "2026년 12월 31일(목)~2027년 1월 1일(금)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2026-12-31",
    "endISO": "2027-01-01",
    "venue": "간절곶",
    "address": "울산광역시 울주군 서생면 대송리",
    "lat": 35.359132,
    "lng": 129.36189,
    "fee": "무료",
    "hours": "18:00~08:00",
    "organizer": "(재)울주문화재단, 울산문화방송",
    "phone": "052-980-2236",
    "homepage": "https://www.ucf.or.kr",
    "cover": "/festivals/img/ganjeolgot-sunrise.jpg",
    "qrPng": "/festivals/qr/ganjeolgot-sunrise.png",
    "qrSvg": "/festivals/qr/ganjeolgot-sunrise.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "한반도에서 새해 첫 해를 맞이하는 간절곶",
    "summary": [
      "한반도에서 새해 첫 일출을 가장 먼저 볼 수 있는 곳으로 알려진 울산 울주 간절곶에서 열리는 해맞이 행사입니다. 12월 31일 밤 송년콘서트와 드론쇼·불꽃쇼가 이어집니다.",
      "1월 1일 새벽 해맞이 퍼포먼스와 떡국 나눔, 체험부스가 운영되고 방한텐트도 마련됩니다. 동해 바다 위로 해가 떠오르는 장면을 보려면 새벽 일찍 도착해야 합니다."
    ],
    "highlights": [
      "간절곶 드론쇼·불꽃쇼",
      "해맞이 퍼포먼스",
      "송년콘서트",
      "떡국 나눔·방한텐트"
    ],
    "programs": [
      "메인프로그램 - 간절곶, 한반도의 첫아침을 열다(드론쇼, 불꽃쇼) - 해맞이 퍼포먼스 - 송년콘서트",
      "부대프로그램 - 새해 떡국 나눔, 체험부스, 울주홍보관 등",
      "편의프로그램 - 방한텐트 운영"
    ],
    "transit": "간절곶은 울산 시내에서 거리가 있어 행사 기간 임시 셔틀·증회 버스 운행 여부를 확인해야 합니다. 새벽 시간 택시도 배차가 몰리므로 귀가 수단을 미리 정하세요.",
    "parking": "간절곶 주차장이 있지만 해넘이·해맞이 시간에는 조기 만차와 교통 통제가 잦습니다. 대중교통·셔틀 이용을 권합니다.",
    "facilities": "간절곶 등대·소망우체통·풍차 등 볼거리와 화장실·편의점이 있으나 새벽 시간에는 대부분 닫혀 있을 수 있습니다. 담요·핫팩·방한용품을 챙기세요.",
    "rain": "해안 바람이 강하고 기온이 낮아 체감온도가 크게 떨어집니다. 비·바람이 심하면 드론쇼·불꽃쇼가 변경될 수 있습니다.",
    "nearby": "서생·울주 방향 민박·펜션과 울산 시내 호텔이 있습니다. 행사 당일 숙소는 빠르게 마감되므로 미리 예약하세요.",
    "faq": [
      {
        "q": "간절곶 해맞이는 언제 열리나요?",
        "a": "등록된 일정 기준 2026년 12월 31일부터 2027년 1월 1일까지 열립니다. 매년 연말연시에 진행됩니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 참여할 수 있습니다. 일부 체험·편의 시설은 별도 요금일 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Ganjeolgot Sunrise Festival",
      "summary": "Korea's first-sunrise festival at Ganjeolgot cape in Ulju, Ulsan, with New Year's Eve concerts, drone and fireworks shows."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 33
  },
  {
    "slug": "seoul-light-gwanghwamun",
    "name": "서울라이트 광화문",
    "nameEn": "Seoul Light Gwanghwamun",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 12월~1월",
    "dates2027": "2026년 12월 11일(금)~2027년 1월 10일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2026-12-11",
    "endISO": "2027-01-10",
    "venue": "광화문광장 일대",
    "address": "서울특별시 종로구 세종로 1-68",
    "lat": 37.5724321,
    "lng": 126.976902,
    "fee": "무료",
    "hours": "18:00 ~ 23:00",
    "organizer": "서울특별시",
    "phone": "02-2133-1936",
    "homepage": "https://seoullightgwanghwamun.com/",
    "cover": "/festivals/img/seoul-light-gwanghwamun.jpg",
    "qrPng": "/festivals/qr/seoul-light-gwanghwamun.png",
    "qrSvg": "/festivals/qr/seoul-light-gwanghwamun.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "광화문과 광장을 빛으로 채우는 미디어아트",
    "summary": [
      "서울특별시가 광화문광장과 광화문 일대에서 여는 겨울 미디어아트 축제입니다. 광화문 미디어파사드와 빛의 터널·바닥 조명 등 빛 조형물이 광장을 따라 이어집니다.",
      "무료로 관람할 수 있고 운영 시간은 18시부터 23시까지입니다. 12월 31일 밤에는 광화문 신년 카운트다운이 함께 진행됩니다."
    ],
    "highlights": [
      "광화문 미디어파사드",
      "광화문광장 빛 조형물",
      "시민참여 프로그램",
      "신년 카운트다운(12월 31일)"
    ],
    "programs": [
      "광화문 미디어파사드 - 〈빛의 교대〉(포바이포), 〈마주치는 시간〉(로와정), 〈하늘-땅-사람〉(홍승혜), 〈데이터 궤적〉(장진승), 〈임계의 낙원〉(람한), 〈INCIDENCE〉(필립 로카)",
      "광화문광장 빛 조형물 - 빛의 발원, 빛의 물길, 빛의 여울, 빛의 구름",
      "시민참여 프로그램 - 모두의 도전(세종문화회관 외벽 미디어파사드), 모두의 소원(해치마당 미디어월)",
      "2027 광화문 신년 카운트다운",
      "22:45 ~"
    ],
    "transit": "지하철 5호선 광화문역이 광장과 바로 연결되고, 1호선 종각역·3호선 경복궁역도 가깝습니다. 행사 기간 주변 도로 통제와 인파 안내를 확인하세요.",
    "parking": "광화문광장 주변은 주차 공간이 거의 없고 도로 통제가 잦습니다. 지하철·버스 이용이 가장 편합니다.",
    "facilities": "광장 주변에 안내소·화장실이 있고, 주말 저녁에는 관람객이 몰립니다. 겨울 밤 관람인 만큼 방한 준비가 필요합니다.",
    "rain": "비·눈이 오면 미디어파사드 색감이 흐려지거나 일부 연출이 변경될 수 있습니다. 우천 시 광장 바닥 미끄럼에 주의하세요.",
    "nearby": "광화문·서촌·종로의 식당과 카페, 도심 호텔이 가깝습니다. 신년 카운트다운 날에는 숙소를 미리 잡아야 합니다.",
    "faq": [
      {
        "q": "서울라이트 광화문은 무료인가요?",
        "a": "무료로 관람할 수 있습니다. 관람 시간은 18시~23시입니다."
      },
      {
        "q": "2027년에도 열리나요?",
        "a": "등록된 일정 기준 2026년 12월 11일부터 2027년 1월 10일까지 운영됩니다. 2027년 겨울 일정은 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "tagline": "Seoul Light Gwanghwamun",
      "summary": "A winter media art festival lighting up Gwanghwamun Gate and Gwanghwamun Square with media facades and light installations."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 34
  },
  {
    "slug": "seoul-lantern",
    "name": "서울빛초롱축제",
    "nameEn": "Seoul Lantern Festival",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 12월~1월",
    "dates2027": "2026년 12월 11일(금)~2027년 1월 31일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2026-12-11",
    "endISO": "2027-01-31",
    "venue": "청계천(청계광장 ~ 삼일교)",
    "address": "서울특별시 중구 태평로1가",
    "lat": 37.569204,
    "lng": 126.977633,
    "fee": "무료",
    "hours": "18:00~23:00",
    "organizer": "서울관광재단",
    "phone": "02-3788-8168",
    "homepage": "http://stolantern.com",
    "cover": "/festivals/img/seoul-lantern.jpg",
    "qrPng": "/festivals/qr/seoul-lantern.png",
    "qrSvg": "/festivals/qr/seoul-lantern.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "청계천을 따라 빛 조형물이 이어지는 서울 겨울 밤",
    "summary": [
      "2009년 시작해 매년 겨울 청계천 일대(청계광장~삼일교)에서 열리는 서울 대표 야간 빛 축제입니다. 한지 등과 미디어아트로 만든 빛 조형물이 물길을 따라 이어집니다.",
      "관람은 무료이며 매일 18시부터 23시까지 운영됩니다. 평일 저녁이 비교적 한산하고, 주말과 연말에는 인파가 몰리므로 안전 안내에 따라 이동하세요."
    ],
    "highlights": [
      "한지 등·미디어아트 빛 조형물",
      "청계광장~삼일교 물길 산책",
      "무료 야간 관람(18~23시)",
      "체험·이벤트 프로그램"
    ],
    "programs": [
      "전통한지 등(燈), 미디어아트 중심의 빛 조형물 전시, 체험 프로그램 운영"
    ],
    "transit": "지하철 1·2호선 시청역, 5호선 광화문역, 1호선 종각역에서 청계천으로 바로 접근할 수 있습니다. 차량보다 지하철 이용을 권합니다.",
    "parking": "청계천 주변은 주차장이 적고 도심 혼잡이 심해 공영주차장도 만차가 잦습니다. 대중교통 이용이 확실합니다.",
    "facilities": "청계천 산책로를 따라 화장실·안내소가 있고, 겨울 밤 추위를 피할 실내 대기 공간은 제한적입니다. 핫팩과 따뜻한 겉옷을 준비하세요.",
    "rain": "비·눈이 오면 산책로가 미끄럽고 일부 조형물이 꺼질 수 있습니다. 우천 시 미끄럼 주의와 관람 구간 안내를 확인하세요.",
    "nearby": "광화문·명동·종로의 식당과 카페가 가깝고, 도심 호텔이 많아 야간 관람 후 이동이 편합니다. 연말에는 주변 숙소 가격이 오르므로 미리 예약하세요.",
    "faq": [
      {
        "q": "서울빛초롱축제는 언제까지 하나요?",
        "a": "등록된 일정 기준 2026년 12월 11일부터 2027년 1월 31일까지 운영됩니다. 방문 전 주최측 공지를 확인하세요."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 관람할 수 있습니다. 일부 체험 프로그램은 별도 운영될 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Seoul Lantern Festival",
      "summary": "Seoul's signature winter lantern festival along Cheonggyecheon stream, with hanji lanterns and media art from Cheonggye Plaza to Samilgyo bridge."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 35
  },
  {
    "slug": "gongju-chestnut",
    "name": "겨울공주 군밤축제",
    "nameEn": "Winter Gongju Roasted Chestnut Festival",
    "region": "충남 공주",
    "regionEn": "Gongju, Chungnam",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 1월",
    "dates2027": "2027년 1월 20일(수)~24일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2027-01-20",
    "endISO": "2027-01-24",
    "venue": "공주금강신관공원 및 미르섬",
    "address": "충청남도 공주시 금벽로 368 (신관동)",
    "lat": 36.4702455198,
    "lng": 127.1275388557,
    "fee": "무료",
    "hours": "11:00~20:00",
    "organizer": "공주시 · 겨울공주군밤축제조직위원회",
    "phone": "041-840-8401",
    "homepage": "https://www.gongjugunbam.com/",
    "cover": "/festivals/img/gongju-chestnut.jpg",
    "qrPng": "/festivals/qr/gongju-chestnut.png",
    "qrSvg": "/festivals/qr/gongju-chestnut.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "대형 화로에서 구워 먹는 공주알밤",
    "summary": [
      "공주시 대표 특산품인 알밤을 주제로 금강신관공원과 미르섬에서 열리는 겨울 축제입니다. 지름 2m 대형 화로에서 알밤을 직접 구워 먹는 대형화로체험이 대표 프로그램입니다.",
      "군밤 그릴존, 눈썰매와 회전썰매를 즐기는 눈꽃왕국, 추억의 오락실 등 가족이 함께할 프로그램이 마련됩니다. 기본 관람은 무료이고 일부 체험은 유료일 수 있습니다."
    ],
    "highlights": [
      "대형 화로 알밤 구워 먹기",
      "공주 군밤 그릴존",
      "겨울공주 눈꽃왕국 눈썰매",
      "추억의 오락실·군밤장수 찾기"
    ],
    "programs": [
      "체험 프로그램 - 대형화로체험, 공주군밤 그릴존, 겨울공주눈꽃왕국, 알밤과 놀아밤 !, 추억의 오락실 등",
      "이벤트 프로그램 - 군밤장수를 찾아라 !, 불타는 군밤타임, 인생세컷 ? 군밤세컷 !",
      "공연 프로그램 - 주무대 공연, 지역예술인 공연",
      "판매 및 홍보 프로그램 - 공주 알밤·가공식품·한우, 먹거리 장터, 푸드트럭, 농·특산품, 공주시굿즈홍보관"
    ],
    "transit": "공주종합버스터미널에서 금강신관공원·미르섬까지 버스나 택시로 이동합니다. 대전·세종·서울 방면 시외버스가 많아 대중교통 접근이 편한 편입니다.",
    "parking": "금강신관공원 주변 주차장이 있으나 행사 기간 혼잡할 수 있습니다. 미르섬 방향 주차와 셔틀 운영 여부는 주최측 공지를 확인하세요.",
    "facilities": "먹거리 장터, 푸드트럭, 농특산물 판매장, 화장실이 운영됩니다. 겨울 야외 행사인 만큼 따뜻한 옷과 장갑을 챙기세요.",
    "rain": "눈·비가 오면 눈놀이 체험과 야외 무대 일정이 축소될 수 있습니다. 방문 전 주최측 공지를 확인하세요.",
    "nearby": "공산성·무령왕릉·제민천 주변에 식당과 카페가 모여 있고, 공주시내 숙소가 가깝습니다. 군밤·밤가공품을 기념품으로 사기 좋습니다.",
    "faq": [
      {
        "q": "2027년 겨울공주 군밤축제는 언제인가요?",
        "a": "2027년 1월 20일부터 1월 24일까지 5일간 열릴 예정입니다(TourAPI 등록 기준). 방문 전 주최측 공지를 확인하세요."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 참여할 수 있지만 일부 체험 프로그램은 유료로 운영될 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Winter Gongju Roasted Chestnut Festival",
      "summary": "A winter chestnut festival in Gongju with a giant roasting furnace, grilled chestnut zone and snow play area for families."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 36
  },
  {
    "slug": "sangju-persimmon",
    "name": "상주곶감축제",
    "nameEn": "Sangju Dried Persimmon Festival",
    "region": "경북 상주",
    "regionEn": "Sangju, Gyeongbuk",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 1월",
    "dates2027": "2027년 1월 22일(금)~24일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2027-01-22",
    "endISO": "2027-01-24",
    "venue": "태평성대 경상감영공원",
    "address": "경상북도 상주시 삼백로 323 (복룡동)",
    "lat": 36.4214275527,
    "lng": 128.1794306032,
    "fee": "무료",
    "hours": "10:00~18:00",
    "organizer": "상주시 · 상주시곶감축제추진위원회",
    "phone": "054-537-7529",
    "homepage": "https://www.sangju.go.kr/gotgamfestival/",
    "cover": "/festivals/img/sangju-persimmon.jpg",
    "qrPng": "/festivals/qr/sangju-persimmon.png",
    "qrSvg": "/festivals/qr/sangju-persimmon.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "전국 최대 곶감 산지 상주의 달콤한 겨울",
    "summary": [
      "전국 최대 곶감 생산지인 상주에서 경상감영공원을 무대로 열리는 3일간의 겨울 축제입니다. 명품 상주곶감을 맛보고 합리적인 가격에 구매할 수 있습니다.",
      "얼음썰매, 연날리기, 곶감따기 체험, 어린이극장 등 가족 프로그램과 임금님 진상재현 퍼레이드 같은 볼거리가 함께 열립니다."
    ],
    "highlights": [
      "명품 상주곶감 시식·판매",
      "임금님 진상재현 퍼레이드",
      "얼음썰매·연날리기",
      "어린이극장·놀이터"
    ],
    "programs": [
      "메인프로그램 - 개막식, 축하공연, 임금님 진상재현 행사(퍼레이드)",
      "부대프로그램 - 특별곶감판매장 운영 등 전시․판매 행사, 상주곶감 특별경매, 라이브커머스 등 운영",
      "소비자 참여 프로그램 - 얼음썰매장, 어린이극장, '상상'놀이터, '주도'놀이터",
      "기타 내용 - 기타 체험․참여프로그램 등"
    ],
    "transit": "상주시외버스터미널에서 경상감영공원까지 도보 또는 택시로 이동이 가능합니다. 대중교통 노선은 터미널에서 확인하세요.",
    "parking": "경상감영공원 주변에 주차 공간이 제한적이라 행사 기간 혼잡할 수 있습니다. 인근 공영주차장을 이용하세요.",
    "facilities": "특산물 판매장, 먹거리 부스, 화장실이 마련됩니다. 야외 행사장이라 추위를 막을 준비가 필요합니다.",
    "rain": "비·눈이 내리면 야외 공연과 얼음썰매 일정이 조정될 수 있습니다. 현장 안내와 주최측 공지를 확인하세요.",
    "nearby": "상주곶감 유통센터·상주곶감마을은 기념품 구매에 좋고, 상주시내 식당가와 숙소가 행사장과 가깝습니다.",
    "faq": [
      {
        "q": "2027년 상주곶감축제는 언제인가요?",
        "a": "2027년 1월 22일부터 1월 24일까지 3일간 열릴 예정입니다(TourAPI 등록 기준). 방문 전 주최측 공지를 확인하세요."
      },
      {
        "q": "곶감을 현장에서 살 수 있나요?",
        "a": "네, 특별 곶감 판매장과 농특산물 판매부스가 운영됩니다. 가격과 구성은 현장에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Sangju Dried Persimmon Festival",
      "summary": "A three-day winter festival in Sangju, Korea's largest dried persimmon region, with tasting, direct sales and family activities."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 37
  },
  {
    "slug": "hwacheon-sancheoneo",
    "name": "얼음나라화천 산천어축제",
    "nameEn": "Hwacheon Sancheoneo Ice Festival",
    "region": "강원 화천",
    "regionEn": "Hwacheon, Gangwon",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 1월",
    "dates2027": "2027년 1월 9일(토)~31일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2027-01-09",
    "endISO": "2027-01-31",
    "venue": "메인 축제장 - 화천천",
    "address": "강원특별자치도 화천군 화천읍 산천어길 79",
    "lat": 38.1087286117,
    "lng": 127.7115939273,
    "fee": "유료 (자세한 사항은 홈페이지 참조)",
    "hours": "09:00~18:00 (밤낚시 18:00~21:00)",
    "organizer": "화천군, 재단법인 나라",
    "phone": "1688-3005",
    "homepage": "https://www.narafestival.com",
    "cover": "/festivals/img/hwacheon-sancheoneo.jpg",
    "qrPng": "/festivals/qr/hwacheon-sancheoneo.png",
    "qrSvg": "/festivals/qr/hwacheon-sancheoneo.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "꽁꽁 언 화천천에서 산천어를 잡는 겨울 축제",
    "summary": [
      "화천천이 얼어붙는 매년 1월, 강원 화천에서 열리는 대표 겨울 축제입니다. 얼음낚시와 맨손잡기로 산천어를 직접 잡고, 잡은 산천어를 회나 구이로 즐길 수 있습니다.",
      "얼음썰매·눈썰매·스케이트 같은 겨울 놀이와 2027년 새로 선보이는 산천어 코타, 핀란드 사우나 등 체험 프로그램이 함께 운영됩니다. 추위가 강한 만큼 방한복·방수장갑·핫팩을 넉넉히 챙기세요."
    ],
    "highlights": [
      "산천어 얼음낚시와 맨손잡기",
      "밤낚시 최대어 이벤트",
      "얼음썰매·눈썰매·아이스 봅슬레이",
      "산천어 코타·핀란드 사우나(2027 신규)"
    ],
    "programs": [
      "산천어 체험 - 얼음낚시(현장/예약), 맨손잡기, 루어낚시",
      "눈/얼음 체험 - 얼곰이성, 세계얼음썰매, 눈썰매, 피겨 스케이트, 얼음축구, 얼음볼링, 아이스 파크골프, 아이스 RC카, 아이스 봅슬레이, 스노우 펀파크, 산천어 코타, 겨울문화촌, 핀란드 사우나, 하늘가르기, 산천어 레일바이크",
      "문화/이벤트 - 축제 여는 마당, 밤낚시 최대어 이벤트, 산타의 휴가, 얼곰이의 산책, 얼음나라 방송국, 천사의 날, 호국이의 날, 조경철 천문대 홍보관, 에티오피아 카페, 산천어 품바 공연, 산천어축제 역사거리, 화천 영수증 이벤트, 산천어 모바일 미니게임, 글로벌 테마 포토존, 닫는 마당(폐막식)",
      "편의/안전 - 종합안내센터, 낚시 가이드, 몸녹임/유아쉼터, 이동 도우미, 축제장 내부 셔틀, 의료 센터, 재난구조대, 화천소방서 등",
      "먹거리/살거리 - 산천어식당, 산천어 회센터/구이터, 향토주전부리장, 농특산물 판매점, 기념품 판매점, 축제 공식 먹거리존, 화천 8대 농특산품 홍보관, 화천 축산 구이터, 산천어 굿즈뽑기 등"
    ],
    "transit": "화천에는 철도역이 없어 춘천에서 시외·시내버스로 이동하는 방식이 일반적입니다. 서울·수도권에서는 춘천역·남춘천역에서 버스를 갈아타는 경로가 많고, 축제 기간 임시 셔틀·증회 여부는 주최측 공지 확인이 필요합니다.",
    "parking": "행사장 주변 임시주차장이 운영되지만 성수기 주말에는 조기 만차가 잦습니다. 오전 일찍 도착하거나 대중교통을 권합니다.",
    "facilities": "행사장 내 화장실, 먹거리 부스, 임대 방한용품·체험 부스가 마련됩니다. 휠체어·유모차 이동 가능 구간은 현장 안내를 확인하세요.",
    "rain": "눈·비가 오면 얼음 상태와 일부 체험 운영이 달라질 수 있습니다. 방수 외투와 여분 양말을 준비하고, 출발 전 운영 공지를 확인하세요.",
    "nearby": "화천읍내 식당가와 화천산천어빛터널, 파로호 전망대가 가깝습니다. 겨울 성수기 숙소는 조기 마감되므로 일정이 정해지면 먼저 예약하세요.",
    "faq": [
      {
        "q": "2027년 화천 산천어축제는 언제인가요?",
        "a": "2027년 1월 9일부터 1월 31일까지 열릴 예정입니다(한국관광공사 TourAPI 등록 기준). 변경될 수 있으니 방문 전 주최측 공지를 확인하세요."
      },
      {
        "q": "얼음낚시는 예약해야 하나요?",
        "a": "현장 접수와 예약이 함께 운영됩니다. 주말·성수기에는 예약이 빠르게 마감될 수 있어 주최측 홈페이지에서 방법을 확인하는 것이 좋습니다."
      }
    ],
    "en": {
      "tagline": "Hwacheon Sancheoneo Ice Festival",
      "summary": "Korea's best-known ice fishing festival on frozen Hwacheoncheon stream, held every January with ice fishing, bare-hand catching, sledding and winter sports."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 38
  },
  {
    "slug": "cheorwon-hantangang-ice",
    "name": "철원 한탄강 얼음트레킹 축제",
    "nameEn": "Cheorwon Hantangang Ice Trekking Festival",
    "region": "강원 철원",
    "regionEn": "Cheorwon, Gangwon",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 1월~2월",
    "dates2027": "2027년 1월 16일(토)~2월 14일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2027-01-16",
    "endISO": "2027-02-14",
    "venue": "철원 한탄강 물윗길트레킹 코스 일원",
    "address": "강원특별자치도 철원군 동송읍 장흥리 725",
    "lat": 38.2034447208,
    "lng": 127.2700362977,
    "fee": "10,000원(철원사랑상품권 5,000원 환급)*물윗길트레킹 요금과 연계",
    "hours": "10:00 - 17:00",
    "organizer": "재단법인 철원문화재단",
    "phone": "033-455-7072",
    "homepage": "https://gcwcf.or.kr/w1_c_6_1/5",
    "cover": "/festivals/img/cheorwon-hantangang-ice.jpg",
    "qrPng": "/festivals/qr/cheorwon-hantangang-ice.png",
    "qrSvg": "/festivals/qr/cheorwon-hantangang-ice.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "한탄강 물윗길을 따라 걷는 얼음 트레킹",
    "summary": [
      "한탄강 물윗길 트레킹 코스와 연계해 열리는 철원의 대표 겨울 축제입니다. 얼어붙은 협곡과 강물 위를 걸으며 철원 한탄강의 설경을 볼 수 있습니다.",
      "승일교 하단 주행사장에서는 눈썰매장, 먹거리 장터, 공연과 똥바람알통구보대회 같은 참여 행사가 함께 열립니다. 얼음 트레킹은 안전 장비와 현장 안내를 따라야 합니다."
    ],
    "highlights": [
      "한탄강 얼음 트레킹 코스",
      "승일교 하단 주행사장 공연",
      "눈썰매장·구움터·농특산물",
      "똥바람알통구보대회"
    ],
    "programs": [
      "메인프로그램 : 한탄강 얼음트레킹 코스 운영, 승일교하단 주행사장 운영, 똥바람알통구보대회 등",
      "부대프로그램 : 눈썰매장, 먹거리장터, 농특산물판매부스, 구움터운영, 메인무대 공연, 평일 노래자랑",
      "소비자 참여 프로그램 : 똥바람알통구보대회"
    ],
    "transit": "철원 동송·신철원 방향 시외버스를 이용한 뒤 축제장까지 택시·차량으로 이동하는 방식이 일반적입니다. 대중교통 배차가 적어 왕복 시간을 미리 확인하세요.",
    "parking": "행사장 인근 주차장이 운영되지만 하루에 몇 시간을 걷는 만큼 안전 장비와 방한화 준비가 우선입니다. 주차·셔틀 정보는 주최측 공지를 확인하세요.",
    "facilities": "트레킹 코스 입구에 안내소·화장실·먹거리 부스가 마련됩니다. 얼음 구간은 미끄럼 주의 안내를 따라야 합니다.",
    "rain": "기온이 오르거나 비가 오면 얼음 상태가 나빠져 트레킹이 통제될 수 있습니다. 전날 기온과 운영 공지를 꼭 확인하세요.",
    "nearby": "철원 평화전망대·소이산·백마고지 등 안보 관광지가 가깝습니다. 동송읍내 식당과 숙소를 함께 잡으면 이동이 편합니다.",
    "faq": [
      {
        "q": "2027년 철원 한탄강 얼음트레킹 축제는 언제인가요?",
        "a": "2027년 1월 16일부터 2월 14일까지 열릴 예정입니다(TourAPI 등록 기준). 방문 전 주최측 공지를 확인하세요."
      },
      {
        "q": "입장료가 있나요?",
        "a": "2026년 기준 10,000원이며 철원사랑상품권 5,000원 환급이 있었고, 물윗길 트레킹 요금과 연계됩니다. 2027년 요금은 달라질 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Cheorwon Hantangang Ice Trekking Festival",
      "summary": "A winter ice trekking festival along the Hantangang River gorge in Cheorwon, with snow sledding and family events at the Seungil Bridge site."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 39
  },
  {
    "slug": "pyeongchang-trout",
    "name": "평창송어축제",
    "nameEn": "Pyeongchang Trout Festival",
    "region": "강원 평창",
    "regionEn": "Pyeongchang, Gangwon",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 1월~2월",
    "dates2027": "2027년 1월 8일(금)~2월 9일(화)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2027-01-08",
    "endISO": "2027-02-09",
    "venue": "진부면 오대천 평창송어축제장",
    "address": "강원특별자치도 평창군 진부면 경강로 3562",
    "lat": 37.633179513,
    "lng": 128.5569912325,
    "fee": "유료",
    "hours": "09:00~17:00",
    "organizer": "평창송어축제위원회",
    "phone": "033-336-4000",
    "homepage": "https://festival700.or.kr/",
    "cover": "/festivals/img/pyeongchang-trout.jpg",
    "qrPng": "/festivals/qr/pyeongchang-trout.png",
    "qrSvg": "/festivals/qr/pyeongchang-trout.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "오대천 위에서 송어를 잡고 겨울 레포츠를 즐긴다",
    "summary": [
      "한강 최상류 오대천이 얼어붙는 평창 진부에서 20여 년째 이어온 겨울 축제입니다. 송어 얼음낚시·맨손잡기·텐트낚시로 잡은 송어를 바로 회나 구이로 맛볼 수 있습니다.",
      "스노우래프팅, 얼음카트, 회전눈썰매 등 겨울 레포츠와 매주 주말 송어낚시대회가 함께 열립니다. 대관령·오대산 고원의 설경을 함께 둘러보기 좋습니다."
    ],
    "highlights": [
      "송어 얼음낚시·텐트낚시",
      "송어 맨손잡기와 시식",
      "스노우래프팅·얼음카트",
      "주말 송어낚시대회"
    ],
    "programs": [
      "송어잡기 - 송어 얼음낚시, 송어 텐트낚시, 맨손잡기, 실내낚시",
      "겨울레포츠 - 눈썰매, 회전눈썰매, 스노우래프팅, 얼음카트, 범퍼카, 얼음자전거, 전통썰매",
      "부대프로그램 - 통기타 공연",
      "소비자 참여 프로그램 - 송어낚시대회(매주 토, 일요일), 보이는라디오",
      "기타 내용 - 다양한 공연, 황금송어잡기"
    ],
    "transit": "진부역·횡계역이 가까워 KTX·무궁화호로 접근하기 편합니다. 역에서 축제장까지는 버스·택시를 이용하며, 배차가 적을 수 있어 귀가 시간을 미리 확인하세요.",
    "parking": "축제장 인근 주차장이 마련되어 있으나 주말에는 혼잡합니다. 차량 이용 시 눈길 감속과 체인·스노우타이어 준비가 필요합니다.",
    "facilities": "낚시 체험존, 먹거리장터, 임대 장비·방한용품 부스가 운영됩니다. 어린이 동반 시 체험존별 이용 연령·보호자 동반 규정을 확인하세요.",
    "rain": "눈·바람이 강한 날에는 체험존 일부가 중단될 수 있습니다. 방수·방풍 외출복과 장갑, 여분 양말을 준비하세요.",
    "nearby": "진부시장의 산채·감자전 등 향토 음식과 알펜시아·용평 일대 리조트가 가깝습니다. 겨울 주말 숙소는 미리 예약해야 합니다.",
    "faq": [
      {
        "q": "2027년 평창송어축제는 언제 열리나요?",
        "a": "2027년 1월 8일부터 2월 9일까지 열릴 예정입니다(TourAPI 등록 기준). 방문 전 주최측 공지를 확인하세요."
      },
      {
        "q": "송어 얼음낚시 요금은 얼마인가요?",
        "a": "2026년 기준 송어 얼음낚시 25,000원, 놀이시설 종합권과 묶은 상품은 43,000원이었습니다. 2027년 요금은 변경될 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Pyeongchang Trout Festival",
      "summary": "An ice fishing and winter sports festival on frozen Odaecheon stream in Jinbu, Pyeongchang, running from early January to early February."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 40
  },
  {
    "slug": "daegwallyeong-snow",
    "name": "대관령눈꽃축제",
    "nameEn": "Daegwallyeong Snow Flower Festival",
    "region": "강원 평창",
    "regionEn": "Pyeongchang, Gangwon",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 2월",
    "dates2027": "2027년 일정 미발표",
    "datesConfirmed": false,
    "lastKnownDates": "2026년 2월 13일(금)~22일(일) 개최",
    "startISO": "",
    "endISO": "",
    "venue": "대관령면 송천일원",
    "address": "강원특별자치도 평창군 대관령로 135-9",
    "lat": 37.6725471801648,
    "lng": 128.711022369115,
    "fee": "유료 (가격 홈페이지 참조)",
    "hours": "10:00~17:00",
    "organizer": "대관령면축제위원회",
    "phone": "033-335-3995",
    "homepage": "http://www.snowfestival.net",
    "cover": "/festivals/img/daegwallyeong-snow.jpg",
    "qrPng": "/festivals/qr/daegwallyeong-snow.png",
    "qrSvg": "/festivals/qr/daegwallyeong-snow.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "눈 조각과 눈터널이 반기는 대관령 겨울",
    "summary": [
      "1993년 시작된 대관령눈꽃축제는 우리나라에서 가장 먼저 열린 겨울 축제 중 하나입니다. 대관령면 송천 일원에서 대형 눈조각과 초대형 눈터널이 관람객을 맞이합니다.",
      "눈꽃썰매·빙판놀이터·눈놀이터 등 가족 단위 놀이와 지역 전통 먹거리도 함께 즐길 수 있습니다. 대관령 특성상 바람이 강하고 체감온도가 낮아 방한 준비가 중요합니다."
    ],
    "highlights": [
      "대형 눈조각과 초대형 눈터널",
      "눈꽃썰매·빙판놀이터",
      "야외 구이·지역 먹거리",
      "눈조각 포토존"
    ],
    "programs": [
      "메인프로그램 : 대형 눈조각, 초대형 눈터널",
      "부대프로그램 : 황병산 멧돼지 얼음땡, 새해맞이 민속놀이, 대형 눈조각 포토존, 눈꽃썰매, 빙판놀이터, 눈놀이터, 야외구이터, 지역전통먹거리 등"
    ],
    "transit": "진부역·횡계역에서 차로 15~25분 거리입니다. 대중교통 배차가 드문 겨울 산간 지역이므로 차량이나 택시 이용을 권합니다.",
    "parking": "축제장 인근 전용 주차장을 이용합니다. 적설 시 빙판 우려가 있으니 미끄럼 방지 신발과 안전운전이 필요합니다.",
    "facilities": "눈놀이존·썰매장·야외 구이장·화장실·먹거리 부스가 마련됩니다. 추위를 피할 수 있는 실내 공간은 제한적일 수 있습니다.",
    "rain": "눈 대신 비가 오면 눈 조형물이 손상될 수 있어 전시·운영이 축소될 수 있습니다. 출발 전 날씨와 주최측 공지를 확인하세요.",
    "nearby": "대관령 옛길·대관령박물관, 진부시장이 가깝고, 평창·강릉 방향 리조트와 숙소가 많습니다.",
    "faq": [
      {
        "q": "대관령눈꽃축제는 보통 언제 열리나요?",
        "a": "보통 2월 중순경에 열립니다. 2026년에는 2월 13일~22일에 개최되었고, 2027년 일정은 아직 발표되지 않았습니다."
      },
      {
        "q": "눈터널과 눈조각은 유료인가요?",
        "a": "축제장 입장·체험은 유료로 운영됩니다. 세부 요금은 해마다 달라질 수 있어 주최측 공지에서 확인하세요."
      }
    ],
    "en": {
      "tagline": "Daegwallyeong Snow Flower Festival",
      "summary": "One of Korea's oldest winter festivals, with giant snow sculptures and a snow tunnel on the high plateau of Daegwallyeong every February."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 41
  },
  {
    "slug": "haeundae-light",
    "name": "해운대 빛축제",
    "nameEn": "Haeundae Light Festival",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "season": "winter",
    "seasonKo": "겨울",
    "months": "매년 12월~1월",
    "dates2027": "2026년 11월 28일(토)~2027년 1월 10일(일)",
    "datesConfirmed": true,
    "lastKnownDates": "",
    "startISO": "2026-11-28",
    "endISO": "2027-01-10",
    "venue": "구남로, 해운대해수욕장 일원",
    "address": "부산광역시 해운대구 중동 1411-14",
    "lat": 35.1592056511,
    "lng": 129.1615365475,
    "fee": "무료",
    "hours": "18:00~23:00",
    "organizer": "해운대구",
    "phone": "051-749-4062",
    "homepage": "https://www.haeundae.go.kr/tour/index.do?menuCd=DOM_000000309006000000",
    "cover": "/festivals/img/haeundae-light.jpg",
    "qrPng": "/festivals/qr/haeundae-light.png",
    "qrSvg": "/festivals/qr/haeundae-light.svg",
    "imageCredit": "한국관광공사 TourAPI (공공누리 제1유형)",
    "tagline": "바다와 심해를 빛으로 그린 해운대 겨울",
    "summary": [
      "해운대스퀘어(구남로)와 해운대해수욕장 일원에서 11월 말부터 1월 초까지 열리는 부산의 대표 빛 축제입니다. 해양 도시답게 바다·항해·심해를 주제로 한 빛 조형물과 미디어아트가 설치됩니다.",
      "무료로 관람할 수 있고 운영 시간은 18시부터 23시까지입니다. 점등식 불꽃쇼와 체험 프로그램도 함께 열립니다."
    ],
    "highlights": [
      "구남로 빛 조형물과 30m 빛터널",
      "해수욕장 심해 테마 조형물",
      "점등식 불꽃쇼·공연",
      "야광 팔찌 만들기 등 체험"
    ],
    "programs": [
      "빛 조형물 전시 - 해운대스퀘어(구남로): 크루즈게이트, 터널게이트, 달포토존, 분수포토존, 크루즈 페스타, 대형 다이버 벌룬, 크리스마스트리 등 - 해운대해수욕장: 대형 배 조형물, 심해탐사기지(잠수함), 미지의 서식지(닻 조형물), 심해 라운지(대형 거북 조형물), 심해의 보물(보물상자, 대형 조개 조형물) 등",
      "체험프로그램 - 야광 바다팔찌 만들기, 보석십자수 무드등 만들기",
      "점등행사 - 불꽃쇼 및 공연"
    ],
    "transit": "부산 지하철 2호선 해운대역 5번 출구로 나오면 구남로와 해운대해수욕장이 도보 거리입니다. 연말 주말에는 도로가 혼잡하니 지하철을 권합니다.",
    "parking": "해운대 공영주차장과 해수욕장 주변 주차장이 있지만 주말 야간에는 만차가 잦습니다. 차라리 해운대역을 이용하세요.",
    "facilities": "해수욕장·구남로 주변에 화장실, 카페, 편의점이 많고 아쿠아리움·호텔 등 실내 이동지도 가깝습니다.",
    "rain": "해안 특성상 바람이 강해 체감온도가 낮습니다. 비·바람이 심하면 일부 조명이 꺼질 수 있고, 바닷바람을 막아 줄 외투가 필요합니다.",
    "nearby": "해운대시장·미포철길·달맞이길 방향 식당과 카페가 많고, 해수욕장 앞 호텔·레지던스 숙소가 밀집해 있습니다. 연말에는 숙소가 빠르게 마감됩니다.",
    "faq": [
      {
        "q": "해운대 빛축제는 언제 열리나요?",
        "a": "등록된 일정 기준 2026년 11월 28일부터 2027년 1월 10일까지 열립니다. 다음 겨울 일정은 주최측 공지를 확인하세요."
      },
      {
        "q": "입장료가 있나요?",
        "a": "무료로 관람할 수 있습니다."
      }
    ],
    "en": {
      "tagline": "Haeundae Light Festival",
      "summary": "A free winter light festival across Haeundae Square and Haeundae Beach, themed on the sea and deep ocean, from late November to early January."
    },
    "source": "한국관광공사 TourAPI 4.0 (공공누리 제1유형) · 2026-12-12 수집 스냅샷, 2026-12-21 확인",
    "no": 42
  }
]

export const festivalSeasons: readonly { code: FestivalSeason; ko: string; en: string }[] = [
  { code: "spring", ko: "봄", en: "Spring" },
  { code: "summer", ko: "여름", en: "Summer" },
  { code: "autumn", ko: "가을", en: "Autumn" },
  { code: "winter", ko: "겨울", en: "Winter" },
];

export function festivalBySlug(slug: string): FestivalGuide | undefined {
  return festivalGuides.find((festival) => festival.slug === slug);
}

export function festivalsBySeason(season: FestivalSeason): FestivalGuide[] {
  return festivalGuides.filter((festival) => festival.season === season);
}

/** 한국어 가이드 경로 (예: /festivals/jinhae-gunhangje/) */
export function festivalPath(slug: string): string {
  return `/festivals/${slug}/`;
}

/** 영어 기본 틀 경로 (예: /en/festivals/jinhae-gunhangje/) */
export function festivalPathEn(slug: string): string {
  return `/en/festivals/${slug}/`;
}

export function festivalPathFor(locale: "ko" | "en", slug: string): string {
  return locale === "ko" ? festivalPath(slug) : festivalPathEn(slug);
}
