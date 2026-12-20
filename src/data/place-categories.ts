import { hotspotGuides } from "@/data/hotspot-guides";
import { marketGuides } from "@/data/market-guides";
import { venueGuides } from "@/data/venue-guides";
import { hubGuides } from "@/data/hub-guides";
import { parkGuides } from "@/data/park-guides";
import { campusGuides } from "@/data/campus-guides";
import type { PlaceCategory, PlaceGuide } from "@/data/place-guide";

/** 허브·상세 화면에서 쓰는 언어별 문구 묶음 */
export type PlaceHubCopy = {
  /** 페이지 메타 title */
  title: string;
  /** 페이지 메타 description (50~170자) */
  description: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  crumb: string;
  statLabels: [string, string, string, string];
  filterRegionAria: string;
  filterTypeAria: string;
  filterAllRegion: string;
  filterAllType: string;
  searchPlaceholder: string;
  searchAria: string;
  countSuffix: string;
  emptyText: string;
  hoursTitle: string;
  hoursBody: string;
  sourceTitle: string;
  sourceBody: string;
  qrTitle: string;
  qrBody: string;
  enLinkLabel: string;
};

export type PlaceHubEntry = {
  key: PlaceCategory;
  guides: readonly PlaceGuide[];
  regions: readonly string[];
  typeGroups: readonly string[];
  ko: PlaceHubCopy;
  en: PlaceHubCopy;
};

const marketHub: PlaceHubEntry = {
  key: "markets",
  guides: marketGuides,
  regions: ["서울", "부산", "대구", "전북", "강원", "제주"],
  typeGroups: ["전통시장", "야시장", "수산·관광시장"],
  ko: {
    title: "전국 대표 전통시장·야시장 가이드 12곳 — 주소·교통·주차·QR",
    description:
      "광장시장·남대문시장·자갈치시장·서문시장·남부시장·동문시장 등 전국 대표 전통시장·야시장 12곳의 주소·가는 길·주차·운영시간·휴무·주변 정보를 정리한 방문 정보 안내입니다. 시장별 고유 QR 코드와 주소 목록도 함께 제공합니다.",
    ogTitle: "전국 대표 전통시장·야시장 가이드 12곳 | 비자이토 트립",
    ogDescription:
      "광장시장부터 자갈치시장·서문시장·남부시장·동문시장까지 전국 대표 전통시장·야시장 12곳의 주소·교통·주차·운영시간을 한곳에. 시장별 고유 QR 코드 포함.",
    twitterTitle: "전국 대표 전통시장·야시장 가이드 12곳 | 비자이토 트립",
    twitterDescription: "전국 대표 전통시장·야시장 12곳의 주소·교통·주차·운영시간을 한곳에.",
    eyebrow: "전국 대표 전통시장·야시장 가이드",
    h1: "시장 한 바퀴, 장 보고 먹고",
    intro:
      "광장시장·남대문시장·통인시장·망원시장부터 부산 자갈치시장·국제시장·부평깡통야시장, 대구 서문시장, 전주 남부시장, 강릉 중앙시장, 속초 관광수산시장, 제주 동문재래시장까지 전국 대표 전통시장·야시장 12곳의 주소·가는 길·주차·운영시간·주변 정보를 한곳에 정리했습니다. 시장마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.",
    crumb: "전통시장·야시장",
    statLabels: ["수록 시장", "광역 지역", "시장 유형", "고유 QR 코드"],
    filterRegionAria: "지역 선택",
    filterTypeAria: "시장 유형 선택",
    filterAllRegion: "전체 지역",
    filterAllType: "전체 유형",
    searchPlaceholder: "시장·지역·유형 검색 (예: 야시장, 부산)",
    searchAria: "시장 검색",
    countSuffix: "곳의 시장",
    emptyText: "조건에 맞는 시장이 없습니다. 다른 지역·유형을 고르거나 검색어를 바꿔 보세요.",
    hoursTitle: "운영시간은 이렇게 확인하세요",
    hoursBody:
      "운영시간·휴무·주차 요금은 점포와 시기에 따라 달라질 수 있어 각 시장 운영기관·지자체 안내를 기준으로 정리했습니다. 방문 전 공식 안내를 꼭 확인해 주세요.",
    sourceTitle: "자료 출처",
    sourceBody:
      "각 시장 공식 홈페이지와 운영기관, 지자체 문화관광 안내, 한국관광공사 열린관광 안내를 2026년 12월 21일 기준으로 확인했습니다. 교통·주차·주변 정보는 운영기관 공식 안내를 따랐습니다.",
    qrTitle: "고유 QR 코드",
    qrBody:
      "시장마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 시장 페이지에서 PNG·SVG로 내려받을 수 있습니다.",
    enLinkLabel: "English outline: Traditional & night market guide (EN)",
  },
  en: {
    title: "Korea Traditional & Night Market Guide — 12 Markets, Transport & QR",
    description:
      "English outline of 12 traditional and night markets across Korea — Gwangjang, Jagalchi, Seomun, Nambu and more, with addresses, transport, parking and QR codes.",
    ogTitle: "Korea Traditional & Night Market Guide | BIZAITO TRIP",
    ogDescription:
      "Addresses, transport and practical notes for 12 traditional and night markets across Korea.",
    twitterTitle: "Korea Traditional & Night Market Guide | BIZAITO TRIP",
    twitterDescription: "12 traditional and night markets across Korea, with transport notes and QR codes.",
    eyebrow: "Korea traditional & night market guide",
    h1: "Korea's traditional markets, one screen",
    intro:
      "An English outline of 12 traditional and night markets across Korea — from Gwangjang and Namdaemun in Seoul to Jagalchi and Bupyeong Kkangtong Night Market in Busan, Seomun in Daegu, Nambu in Jeonju, Gangneung and Sokcho Jungang markets and Dongmun in Jeju. Each market has its own QR code. The full guide is in Korean.",
    crumb: "Traditional & night markets",
    statLabels: ["Markets", "Regions", "Market types", "QR codes"],
    filterRegionAria: "Filter by region",
    filterTypeAria: "Filter by type",
    filterAllRegion: "All regions",
    filterAllType: "All types",
    searchPlaceholder: "Search market, region or type",
    searchAria: "Search markets",
    countSuffix: "markets",
    emptyText: "No market matches your filters. Try another region, type or search word.",
    hoursTitle: "How hours are listed",
    hoursBody:
      "Opening hours, closing days and parking fees vary by shop and season. Details follow official operator notices — please check the official notice before you visit.",
    sourceTitle: "Sources",
    sourceBody:
      "Official market websites, regional tourism offices and Korea Tourism Organization accessibility listings, checked on 21 December 2026. Transport, parking and nearby information follow official operator notices.",
    qrTitle: "Unique QR codes",
    qrBody:
      "Every market has its own page and its own QR code, available as PNG and SVG on each market page.",
    enLinkLabel: "한국어 전체 가이드 보기 →",
  },
};

const hotspotHub: PlaceHubEntry = {
  key: "hotspots",
  guides: hotspotGuides,
  regions: ["서울", "부산", "전북", "경북", "대구"],
  typeGroups: ["카페·산책", "한옥·문화", "쇼핑·번화가", "글로벌·나이트", "랜드마크"],
  ko: {
    title: "서울·전국 대표 핫플 거리 가이드 12곳 — 위치·교통·주차·QR",
    description:
      "서울 성수 연무장길·홍대·연남동·명동·이태원·한남동·익선동·북촌·삼청동·잠실 롯데월드타워와 부산 해리단길·광안리, 전주 한옥마을, 경주 황리단길, 대구 동성로까지 핫플 거리 12곳의 위치·교통·주차·주변 정보를 정리한 방문 정보 안내입니다.",
    ogTitle: "서울·전국 대표 핫플 거리 가이드 12곳 | 비자이토 트립",
    ogDescription:
      "성수 연무장길부터 홍대·연남동, 익선동, 부산 해리단길, 전주 한옥마을, 경주 황리단길까지 핫플 거리 12곳의 위치·교통·주차·주변 정보를 한곳에.",
    twitterTitle: "서울·전국 대표 핫플 거리 가이드 12곳 | 비자이토 트립",
    twitterDescription: "서울·전국 대표 핫플 거리 12곳의 위치·교통·주차·주변 정보를 한곳에.",
    eyebrow: "서울·전국 대표 핫플 거리 가이드",
    h1: "요즘 뜨는 거리, 어디부터 걸을까",
    intro:
      "성수 연무장길, 홍대·연남동, 명동, 이태원·한남동, 익선동 한옥거리, 북촌·삼청동, 잠실 롯데월드타워 일대, 부산 해리단길·광안리, 전주 한옥마을, 경주 황리단길, 대구 동성로까지 서울·전국 대표 핫플 거리 12곳을 골랐습니다. 가까운 지하철역과 출구, 주차장, 상권 특성과 주의사항을 한곳에 정리했고, 거리마다 고유 QR 코드가 붙어 있습니다.",
    crumb: "핫플 거리",
    statLabels: ["수록 핫플", "광역 지역", "거리 유형", "고유 QR 코드"],
    filterRegionAria: "지역 선택",
    filterTypeAria: "거리 유형 선택",
    filterAllRegion: "전체 지역",
    filterAllType: "전체 유형",
    searchPlaceholder: "거리·지역 검색 (예: 성수, 부산, 한옥)",
    searchAria: "핫플 거리 검색",
    countSuffix: "곳의 핫플 거리",
    emptyText: "조건에 맞는 핫플 거리가 없습니다. 다른 지역을 고르거나 검색어를 바꿔 보세요.",
    hoursTitle: "거리 정보는 이렇게 확인하세요",
    hoursBody:
      "거리는 상시 개방이지만 매장 영업시간·팝업 일정·관광 제한 시간은 수시로 바뀝니다. 북촌 특별관리지역처럼 시간 제한이 있는 곳도 있으니 방문 전 공식 안내를 꼭 확인해 주세요.",
    sourceTitle: "자료 출처",
    sourceBody:
      "서울관광재단 비짓서울, 부산광역시 비짓부산, 지자체 문화관광 안내, 서울시 공원·주차 안내를 2026년 12월 21일 기준으로 확인했습니다.",
    qrTitle: "고유 QR 코드",
    qrBody:
      "거리마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 거리 페이지에서 PNG·SVG로 내려받을 수 있습니다.",
    enLinkLabel: "English outline: Hotspot streets guide (EN)",
  },
  en: {
    title: "Korea Hotspot Streets Guide — 12 Areas, Transport & QR",
    description:
      "English outline of 12 popular streets across Korea — Seongsu, Hongdae, Myeongdong, Ikseon-dong, Bukchon, Haeridan-gil, Gwangalli, Jeonju Hanok Village and more.",
    ogTitle: "Korea Hotspot Streets Guide | BIZAITO TRIP",
    ogDescription: "Locations, transport, parking and notes for 12 hotspot streets across Korea.",
    twitterTitle: "Korea Hotspot Streets Guide | BIZAITO TRIP",
    twitterDescription: "12 hotspot streets across Korea, with transport notes and QR codes.",
    eyebrow: "Korea hotspot streets guide",
    h1: "Korea's busiest streets, one screen",
    intro:
      "An English outline of 12 hotspot streets and neighbourhoods across Korea — Seongsu Yeonmujang-gil, Hongdae and Yeonnam-dong, Myeongdong, Itaewon and Hannam, Ikseon-dong, Bukchon and Samcheong-dong, Lotte World Tower in Jamsil, Busan's Haeridan-gil and Gwangalli, Jeonju Hanok Village, Gyeongju Hwangnidan-gil and Daegu Dongseongno. The full guide is in Korean.",
    crumb: "Hotspot streets",
    statLabels: ["Hotspots", "Regions", "Street types", "QR codes"],
    filterRegionAria: "Filter by region",
    filterTypeAria: "Filter by type",
    filterAllRegion: "All regions",
    filterAllType: "All types",
    searchPlaceholder: "Search street or region",
    searchAria: "Search hotspots",
    countSuffix: "hotspots",
    emptyText: "No hotspot matches your filters. Try another region or search word.",
    hoursTitle: "How street info is listed",
    hoursBody:
      "Streets are open all day, but shop hours, pop-up schedules and visitor time limits change often. Check the official notice before you visit.",
    sourceTitle: "Sources",
    sourceBody:
      "Seoul Tourism Organization VisitSeoul, Visit Busan, regional tourism offices and Seoul park and parking notices, checked on 21 December 2026.",
    qrTitle: "Unique QR codes",
    qrBody:
      "Every street has its own page and its own QR code, available as PNG and SVG on each page.",
    enLinkLabel: "한국어 전체 가이드 보기 →",
  },
};

const venueHub: PlaceHubEntry = {
  key: "venues",
  guides: venueGuides,
  regions: ["서울", "인천", "경기", "대전", "부산", "광주"],
  typeGroups: ["콘서트장", "공연장", "경기장·돔구장"],
  ko: {
    title: "전국 대형 콘서트장·경기장·공연장 가이드 12곳 — 교통·주차·QR",
    description:
      "KSPO DOME·고척스카이돔·잠실종합운동장·서울월드컵경기장·인스파이어 아레나·세종문화회관·예술의전당·인천아시아드주경기장·부산사직종합운동장 등 전국 대형 콘서트장·경기장·공연장 12곳의 주소·교통·주차·수용 규모를 정리한 방문 정보 안내입니다.",
    ogTitle: "전국 대형 콘서트장·경기장·공연장 가이드 12곳 | 비자이토 트립",
    ogDescription:
      "KSPO DOME, 고척스카이돔, 잠실종합운동장, 서울월드컵경기장, 인스파이어 아레나, 세종문화회관, 예술의전당 등 12곳의 교통·주차·수용 규모를 한곳에.",
    twitterTitle: "전국 대형 콘서트장·경기장·공연장 가이드 12곳 | 비자이토 트립",
    twitterDescription: "전국 대형 콘서트장·경기장·공연장 12곳의 교통·주차·수용 규모를 한곳에.",
    eyebrow: "전국 대형 콘서트장·경기장·공연장 가이드",
    h1: "공연·경기 가는 길, 한눈에",
    intro:
      "KSPO DOME, 고척스카이돔, 잠실종합운동장, 서울월드컵경기장, 인스파이어 아레나, 세종문화회관, 예술의전당, 인천아시아드주경기장, 부산사직종합운동장, 대전·수원·광주 월드컵경기장까지 전국 대형 콘서트장·경기장·공연장 12곳의 주소·가까운 지하철역과 출구·주차요금·수용 규모를 한곳에 정리했습니다. 시설마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.",
    crumb: "콘서트장·경기장·공연장",
    statLabels: ["수록 시설", "광역 지역", "시설 유형", "고유 QR 코드"],
    filterRegionAria: "지역 선택",
    filterTypeAria: "시설 유형 선택",
    filterAllRegion: "전체 지역",
    filterAllType: "전체 유형",
    searchPlaceholder: "공연장·지역·유형 검색 (예: 돔, 인천)",
    searchAria: "공연장·경기장 검색",
    countSuffix: "곳의 공연장·경기장",
    emptyText: "조건에 맞는 시설이 없습니다. 다른 지역·유형을 고르거나 검색어를 바꿔 보세요.",
    hoursTitle: "공연·경기 일정은 이렇게 확인하세요",
    hoursBody:
      "각 시설의 운영시간은 공연·경기 일정에 따라 달라집니다. 주차요금·셔틀버스·입장 게이트도 행사마다 다를 수 있으니 방문 전 공식 안내를 꼭 확인해 주세요.",
    sourceTitle: "자료 출처",
    sourceBody:
      "각 시설 운영기관 공식 홈페이지와 지자체 안내, 주차 안내를 2026년 12월 21일 기준으로 확인했습니다. 수용 규모·좌석 수는 운영기관 시설개요 기준입니다.",
    qrTitle: "고유 QR 코드",
    qrBody:
      "시설마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 시설 페이지에서 PNG·SVG로 내려받을 수 있습니다.",
    enLinkLabel: "English outline: Concert arenas, stadiums & theaters (EN)",
  },
  en: {
    title: "Korea Concert Arenas, Stadiums & Theaters — 12 Venues, Transport & QR",
    description:
      "English outline of 12 Korean arenas, stadiums and theaters — KSPO DOME, Gocheok Sky Dome, Jamsil, Seoul World Cup Stadium, Inspire Arena, Sejong Center and more.",
    ogTitle: "Korea Concert Arenas, Stadiums & Theaters | BIZAITO TRIP",
    ogDescription: "Capacity, transport and parking notes for 12 major concert venues and stadiums across Korea.",
    twitterTitle: "Korea Concert Arenas, Stadiums & Theaters | BIZAITO TRIP",
    twitterDescription: "12 major concert arenas, stadiums and theaters across Korea.",
    eyebrow: "Korea concert arenas, stadiums & theaters",
    h1: "Korea's big venues, one screen",
    intro:
      "An English outline of 12 major concert arenas, stadiums and theaters across Korea — KSPO DOME, Gocheok Sky Dome, Jamsil Sports Complex, Seoul World Cup Stadium, Inspire Arena, Sejong Center, Seoul Arts Center, Incheon Asiad Main Stadium, Busan Sajik Sports Complex, and the Daejeon, Suwon and Gwangju World Cup stadiums. The full guide is in Korean.",
    crumb: "Arenas, stadiums & theaters",
    statLabels: ["Venues", "Regions", "Venue types", "QR codes"],
    filterRegionAria: "Filter by region",
    filterTypeAria: "Filter by type",
    filterAllRegion: "All regions",
    filterAllType: "All types",
    searchPlaceholder: "Search venue, region or type",
    searchAria: "Search venues",
    countSuffix: "venues",
    emptyText: "No venue matches your filters. Try another region, type or search word.",
    hoursTitle: "How venue schedules are listed",
    hoursBody:
      "Operating hours depend on each concert or match schedule. Parking fees, shuttle buses and gates also vary by event — check the official notice before you visit.",
    sourceTitle: "Sources",
    sourceBody:
      "Official venue websites, municipal notices and parking guides, checked on 21 December 2026. Capacity and seat counts follow operator facility summaries.",
    qrTitle: "Unique QR codes",
    qrBody:
      "Every venue has its own page and its own QR code, available as PNG and SVG on each page.",
    enLinkLabel: "한국어 전체 가이드 보기 →",
  },
};

const hubHub: PlaceHubEntry = {
  key: "hubs",
  guides: hubGuides,
  regions: ["서울", "인천", "대구", "대전", "전남광주", "부산"],
  typeGroups: ["철도역", "공항", "버스터미널", "항만·크루즈"],
  ko: {
    title: "전국 KTX역·공항·터미널·크루즈 기항지 가이드 12곳 — 교통·주차·QR",
    description:
      "서울역·용산역·수서역·부산역·동대구역·광주송정역·대전역, 인천공항 제1·2여객터미널, 서울고속버스터미널, 부산항 국제여객터미널·인천항 크루즈터미널까지 주요 교통 거점 12곳의 주소·교통·주차·운영 정보를 정리한 방문 안내입니다.",
    ogTitle: "전국 KTX역·공항·터미널·크루즈 기항지 가이드 12곳 | 비자이토 트립",
    ogDescription:
      "서울역·수서역·부산역·인천공항 T1·T2·서울고속버스터미널·부산항 국제여객터미널·인천항 크루즈터미널 등 교통 거점 12곳의 주소·교통·주차를 한곳에. 거점별 고유 QR 코드 포함.",
    twitterTitle: "전국 KTX역·공항·터미널·크루즈 기항지 가이드 12곳 | 비자이토 트립",
    twitterDescription: "전국 주요 KTX역·공항·터미널·크루즈 기항지 12곳의 주소·교통·주차를 한곳에.",
    eyebrow: "전국 KTX역·공항·터미널·크루즈 기항지 가이드",
    h1: "떠나는 길목, 한눈에 정리",
    intro:
      "서울역·용산역·수서역·부산역·동대구역·광주송정역·대전역 같은 KTX·고속철도역과 인천국제공항 제1·2여객터미널, 서울고속버스터미널, 부산항 국제여객터미널, 인천항 국제여객·크루즈터미널까지 전국 주요 교통 거점 12곳의 주소·대중교통·주차·운영 정보를 한곳에 정리했습니다. 거점마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.",
    crumb: "교통 거점",
    statLabels: ["수록 거점", "광역 지역", "거점 유형", "고유 QR 코드"],
    filterRegionAria: "지역 선택",
    filterTypeAria: "거점 유형 선택",
    filterAllRegion: "전체 지역",
    filterAllType: "전체 유형",
    searchPlaceholder: "역·공항·터미널 검색 (예: 공항, 부산)",
    searchAria: "교통 거점 검색",
    countSuffix: "곳의 교통 거점",
    emptyText: "조건에 맞는 거점이 없습니다. 다른 지역·유형을 고르거나 검색어를 바꿔 보세요.",
    hoursTitle: "운행 시간은 이렇게 확인하세요",
    hoursBody:
      "열차·항공·여객선 시간표와 역사 운영시간은 날짜와 운항편에 따라 달라집니다. 주차요금·승강장·터미널 위치도 바뀔 수 있으니 방문 전 공식 안내를 꼭 확인해 주세요.",
    sourceTitle: "자료 출처",
    sourceBody:
      "코레일·SR·인천국제공항공사·서울고속버스터미널·부산항만공사·인천항만공사 등 운영기관 공식 안내를 2026년 12월 21일 기준으로 확인했습니다. 주차요금·면수는 운영기관 안내를 따랐습니다.",
    qrTitle: "고유 QR 코드",
    qrBody:
      "거점마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 거점 페이지에서 PNG·SVG로 내려받을 수 있습니다.",
    enLinkLabel: "English outline: Transport hubs guide (EN)",
  },
  en: {
    title: "Korea Transport Hubs Guide — 12 Stations, Airports & Terminals",
    description:
      "English outline of 12 Korean transport hubs — major rail stations, Incheon Airport terminals, the express bus terminal and port cruise terminals, with transport notes.",
    ogTitle: "Korea Transport Hubs Guide | BIZAITO TRIP",
    ogDescription: "Addresses, transport and parking notes for 12 major stations, airports and terminals in Korea.",
    twitterTitle: "Korea Transport Hubs Guide | BIZAITO TRIP",
    twitterDescription: "12 major stations, airports and terminals across Korea, with transport notes and QR codes.",
    eyebrow: "Korea transport hubs guide",
    h1: "Korea's transport hubs, one screen",
    intro:
      "An English outline of 12 major transport hubs across Korea — Seoul, Yongsan, Suseo, Busan, Dongdaegu, GwangjuSongjeong and Daejeon stations, Incheon Airport Terminals 1 and 2, Seoul Express Bus Terminal, Busan Port International Passenger Terminal and Incheon Port cruise terminal. The full guide is in Korean.",
    crumb: "Transport hubs",
    statLabels: ["Hubs", "Regions", "Hub types", "QR codes"],
    filterRegionAria: "Filter by region",
    filterTypeAria: "Filter by type",
    filterAllRegion: "All regions",
    filterAllType: "All types",
    searchPlaceholder: "Search hub, region or type",
    searchAria: "Search transport hubs",
    countSuffix: "hubs",
    emptyText: "No hub matches your filters. Try another region, type or search word.",
    hoursTitle: "How timetables are listed",
    hoursBody:
      "Train, flight and ferry schedules change by date and service. Parking fees, platforms and terminal locations can also change — please check the official notice before you visit.",
    sourceTitle: "Sources",
    sourceBody:
      "Official notices from Korail, SR, Incheon International Airport, Seoul Express Bus Terminal, Busan Port Authority and Incheon Port Authority, checked on 21 December 2026.",
    qrTitle: "Unique QR codes",
    qrBody: "Every hub has its own page and its own QR code, available as PNG and SVG on each page.",
    enLinkLabel: "한국어 전체 가이드 보기 →",
  },
};

const parkHub: PlaceHubEntry = {
  key: "parks",
  guides: parkGuides,
  regions: ["강원", "서울", "제주", "경남", "경북", "부산", "전북"],
  typeGroups: ["국립공원", "해수욕장", "스키장"],
  ko: {
    title: "전국 국립공원·해수욕장·스키장 가이드 12곳 — 교통·주차·QR",
    description:
      "설악산·북한산·한라산·지리산·경주국립공원, 해운대·광안리·경포·속초·협재해수욕장, 무주덕유산리조트·모나용평까지 전국 대표 국립공원·해수욕장·스키장 12곳의 주소·교통·주차·운영 정보를 정리한 방문 정보 안내입니다.",
    ogTitle: "전국 국립공원·해수욕장·스키장 가이드 12곳 | 비자이토 트립",
    ogDescription:
      "설악산·북한산·한라산·지리산·경주국립공원, 해운대·광안리·경포·속초·협재해수욕장, 무주덕유산리조트·모나용평 12곳의 교통·주차·운영 정보를 한곳에.",
    twitterTitle: "전국 국립공원·해수욕장·스키장 가이드 12곳 | 비자이토 트립",
    twitterDescription: "전국 국립공원·해수욕장·스키장 12곳의 교통·주차·운영 정보를 한곳에.",
    eyebrow: "전국 국립공원·해수욕장·스키장 가이드",
    h1: "산과 바다, 계절마다 다른 풍경",
    intro:
      "설악산·북한산·한라산·지리산·경주국립공원 같은 국립공원, 해운대·광안리·경포·속초·협재해수욕장, 무주덕유산리조트와 모나용평까지 전국 대표 국립공원·해수욕장·스키장 12곳의 주소·대중교통·주차·운영 정보를 한곳에 정리했습니다. 장소마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.",
    crumb: "국립공원·해수욕장·스키장",
    statLabels: ["수록 명소", "광역 지역", "명소 유형", "고유 QR 코드"],
    filterRegionAria: "지역 선택",
    filterTypeAria: "명소 유형 선택",
    filterAllRegion: "전체 지역",
    filterAllType: "전체 유형",
    searchPlaceholder: "공원·해변·스키장 검색 (예: 해수욕장, 제주)",
    searchAria: "국립공원·해수욕장·스키장 검색",
    countSuffix: "곳의 명소",
    emptyText: "조건에 맞는 명소가 없습니다. 다른 지역·유형을 고르거나 검색어를 바꿔 보세요.",
    hoursTitle: "개장·입산 시간은 이렇게 확인하세요",
    hoursBody:
      "국립공원 입산시간 통제, 해수욕장 개장 기간, 스키장 운영 시간은 계절과 날씨에 따라 달라집니다. 탐방로·리프트 운휴 여부도 수시로 바뀌니 방문 전 공식 안내를 꼭 확인해 주세요.",
    sourceTitle: "자료 출처",
    sourceBody:
      "국립공원공단·각 지자체 관광 안내·한국관광공사·리조트 공식 홈페이지를 2026년 12월 21일 기준으로 확인했습니다. 주차요금·개장 기간은 운영기관 안내를 따랐습니다.",
    qrTitle: "고유 QR 코드",
    qrBody:
      "명소마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 명소 페이지에서 PNG·SVG로 내려받을 수 있습니다.",
    enLinkLabel: "English outline: National parks, beaches & ski resorts (EN)",
  },
  en: {
    title: "Korea National Parks, Beaches & Ski Resorts — 12 Places & QR",
    description:
      "English outline of 12 Korean parks, beaches and ski resorts — Seoraksan, Bukhansan, Hallasan, Jirisan, Haeundae, Gwangalli, Gyeongpo, Sokcho, Hyeopjae, Muju, Yongpyong.",
    ogTitle: "Korea National Parks, Beaches & Ski Resorts | BIZAITO TRIP",
    ogDescription: "Addresses, transport and parking notes for 12 parks, beaches and ski resorts across Korea.",
    twitterTitle: "Korea National Parks, Beaches & Ski Resorts | BIZAITO TRIP",
    twitterDescription: "12 national parks, beaches and ski resorts across Korea, with transport notes and QR codes.",
    eyebrow: "Korea national parks, beaches & ski resorts",
    h1: "Korea's mountains and coasts, one screen",
    intro:
      "An English outline of 12 national parks, beaches and ski resorts across Korea — Seoraksan, Bukhansan, Hallasan, Jirisan and Gyeongju national parks, Haeundae, Gwangalli, Gyeongpo, Sokcho and Hyeopjae beaches, and Muju Deogyusan and Mona Yongpyong resorts. The full guide is in Korean.",
    crumb: "Parks, beaches & ski resorts",
    statLabels: ["Places", "Regions", "Place types", "QR codes"],
    filterRegionAria: "Filter by region",
    filterTypeAria: "Filter by type",
    filterAllRegion: "All regions",
    filterAllType: "All types",
    searchPlaceholder: "Search park, beach or region",
    searchAria: "Search parks and beaches",
    countSuffix: "places",
    emptyText: "No place matches your filters. Try another region, type or search word.",
    hoursTitle: "How opening and trail times are listed",
    hoursBody:
      "National park trail gates, beach seasons and ski hours change with the season and weather. Check the official notice before you visit.",
    sourceTitle: "Sources",
    sourceBody:
      "Korea National Park Service, regional tourism offices, Korea Tourism Organization and official resort websites, checked on 21 December 2026.",
    qrTitle: "Unique QR codes",
    qrBody: "Every place has its own page and its own QR code, available as PNG and SVG on each page.",
    enLinkLabel: "한국어 전체 가이드 보기 →",
  },
};

const campusHub: PlaceHubEntry = {
  key: "campus",
  guides: campusGuides,
  regions: ["서울", "경기", "대전", "부산"],
  typeGroups: ["종합병원", "대학 캠퍼스"],
  ko: {
    title: "전국 대형 종합병원·대학 캠퍼스 가이드 12곳 — 교통·주차·QR",
    description:
      "서울대학교병원·강남세브란스병원·서울아산병원·세브란스병원·서울성모병원·분당서울대학교병원, 서울대 관악·연세대 신촌·고려대 안암·성균관대·KAIST·부산대까지 대형 종합병원·대학 캠퍼스 12곳의 주소·교통·주차 정보를 정리했습니다.",
    ogTitle: "전국 대형 종합병원·대학 캠퍼스 가이드 12곳 | 비자이토 트립",
    ogDescription:
      "서울대학교병원·세브란스병원·서울아산병원·서울성모병원·분당서울대병원과 서울대·연세대·고려대·성균관대·KAIST·부산대 12곳의 교통·주차 정보를 한곳에.",
    twitterTitle: "전국 대형 종합병원·대학 캠퍼스 가이드 12곳 | 비자이토 트립",
    twitterDescription: "대형 종합병원·대학 캠퍼스 12곳의 주소·교통·주차 정보를 한곳에.",
    eyebrow: "전국 대형 종합병원·대학 캠퍼스 가이드",
    h1: "병원과 캠퍼스 가는 길, 한눈에",
    intro:
      "서울대학교병원·강남세브란스병원·서울아산병원·세브란스병원·서울성모병원·분당서울대학교병원 같은 대형 종합병원과 서울대학교 관악·연세대학교 신촌·고려대학교 안암·성균관대학교·KAIST 대전·부산대학교 부산캠퍼스까지 12곳의 주소·대중교통·주차·운영 정보를 한곳에 정리했습니다. 곳마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.",
    crumb: "종합병원·대학 캠퍼스",
    statLabels: ["수록 시설", "광역 지역", "시설 유형", "고유 QR 코드"],
    filterRegionAria: "지역 선택",
    filterTypeAria: "시설 유형 선택",
    filterAllRegion: "전체 지역",
    filterAllType: "전체 유형",
    searchPlaceholder: "병원·대학 검색 (예: 병원, 대전)",
    searchAria: "종합병원·대학 캠퍼스 검색",
    countSuffix: "곳의 병원·캠퍼스",
    emptyText: "조건에 맞는 시설이 없습니다. 다른 지역·유형을 고르거나 검색어를 바꿔 보세요.",
    hoursTitle: "진료·개방 시간은 이렇게 확인하세요",
    hoursBody:
      "병원 진료시간·휴진일과 응급실 운영, 대학 캠퍼스 건물 개방 시간은 기관과 날짜에 따라 달라집니다. 주차요금·면회·출입 규정도 수시로 바뀌니 방문 전 공식 안내를 꼭 확인해 주세요.",
    sourceTitle: "자료 출처",
    sourceBody:
      "각 병원·대학교 공식 홈페이지와 건강보험심사평가원 병원정보를 2026년 12월 21일 기준으로 확인했습니다. 진료시간·주차요금은 기관 안내를 따랐습니다.",
    qrTitle: "고유 QR 코드",
    qrBody:
      "시설마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 시설 페이지에서 PNG·SVG로 내려받을 수 있습니다.",
    enLinkLabel: "English outline: Major hospitals & university campuses (EN)",
  },
  en: {
    title: "Korea Major Hospitals & University Campuses — 12 Places & QR",
    description:
      "English outline of 12 major Korean hospitals and university campuses — SNU, Severance, Asan, Seoul St. Mary's, SNU Bundang, Yonsei, Korea, SKKU, KAIST and PNU.",
    ogTitle: "Korea Major Hospitals & University Campuses | BIZAITO TRIP",
    ogDescription: "Addresses, transport and parking notes for 12 major hospitals and university campuses in Korea.",
    twitterTitle: "Korea Major Hospitals & University Campuses | BIZAITO TRIP",
    twitterDescription: "12 major hospitals and university campuses across Korea, with transport notes and QR codes.",
    eyebrow: "Korea major hospitals & university campuses",
    h1: "Korea's big hospitals and campuses, one screen",
    intro:
      "An English outline of 12 major hospitals and university campuses across Korea — Seoul National University Hospital, Gangnam Severance, Asan Medical Center, Severance, Seoul St. Mary's, SNU Bundang Hospital, SNU Gwanak, Yonsei Sinchon, Korea University Anam, Sungkyunkwan University, KAIST and Pusan National University. The full guide is in Korean.",
    crumb: "Major hospitals & campuses",
    statLabels: ["Places", "Regions", "Place types", "QR codes"],
    filterRegionAria: "Filter by region",
    filterTypeAria: "Filter by type",
    filterAllRegion: "All regions",
    filterAllType: "All types",
    searchPlaceholder: "Search hospital, campus or region",
    searchAria: "Search hospitals and campuses",
    countSuffix: "places",
    emptyText: "No place matches your filters. Try another region, type or search word.",
    hoursTitle: "How opening hours are listed",
    hoursBody:
      "Hospital clinic hours and campus building access vary by department and date. Parking fees and visiting rules can change — check the official notice before you visit.",
    sourceTitle: "Sources",
    sourceBody:
      "Official hospital and university websites and Korean Health Insurance Review and Assessment Service listings, checked on 21 December 2026.",
    qrTitle: "Unique QR codes",
    qrBody: "Every place has its own page and its own QR code, available as PNG and SVG on each page.",
    enLinkLabel: "한국어 전체 가이드 보기 →",
  },
};

export const placeHubs: Record<PlaceCategory, PlaceHubEntry> = {
  markets: marketHub,
  hotspots: hotspotHub,
  venues: venueHub,
  hubs: hubHub,
  parks: parkHub,
  campus: campusHub,
};

export const placeCategoryOrder: readonly PlaceCategory[] = ["markets", "hotspots", "venues", "hubs", "parks", "campus"];

export function hubFor(category: PlaceCategory): PlaceHubEntry {
  return placeHubs[category];
}

export function placePath(category: PlaceCategory, slug: string): string {
  return `/${category}/${slug}/`;
}

export function placePathEn(category: PlaceCategory, slug: string): string {
  return `/en/${category}/${slug}/`;
}

export function hubPath(category: PlaceCategory, locale: "ko" | "en" = "ko"): string {
  return locale === "ko" ? `/${category}/` : `/en/${category}/`;
}

export function guideFor(category: PlaceCategory, slug: string): PlaceGuide | undefined {
  return placeHubs[category].guides.find((guide) => guide.slug === slug);
}

/** 같은 지역·같은 유형을 우선해 함께 볼 장소 3곳을 고른다 */
export function relatedGuides(category: PlaceCategory, guide: PlaceGuide, limit = 3): PlaceGuide[] {
  const pool = placeHubs[category].guides.filter((item) => item.slug !== guide.slug);
  const scored = pool
    .map((item) => ({
      item,
      score:
        (item.regionGroup === guide.regionGroup ? 2 : 0) +
        (guide.typeGroup && item.typeGroup === guide.typeGroup ? 1 : 0) +
        (item.region === guide.region ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.item.no - b.item.no);
  const picked = scored.slice(0, limit).map((entry) => entry.item);
  if (picked.length < limit) {
    for (const item of placeHubs[category].guides) {
      if (picked.length >= limit) break;
      if (item.slug !== guide.slug && !picked.some((p) => p.slug === item.slug)) picked.push(item);
    }
  }
  return picked;
}
