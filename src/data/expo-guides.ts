/**
 * 전국 주요 전시회·박람회 가이드 데이터 (2027년 1~3월 · 6대 전시장 · 30곳).
 *
 * - 일정·운영시간·입장료·주최·홈페이지: 킨텍스·코엑스·벡스코·엑스코·김대중컨벤션센터·대전컨벤션센터
 *   공식 일정과 주최측 공식 홈페이지에서 2026-12-21 확인한 공개 정보.
 * - 확인되지 않은 항목은 지어내지 않고 "주최측 공지 확인"으로 적는다(가짜 날짜 0건).
 * - 교통·주차·주변 편의: 각 전시장 공식 안내 기준. 변동 가능 정보이므로 방문 전 주최측 공지를 확인해야 한다.
 */

export type ExpoVenueCode = "kintex" | "coex" | "bexco" | "exco" | "kdj" | "dcc";
export type ExpoMonth = 1 | 2 | 3;
export type ExpoFaq = { q: string; a: string };

export type ExpoVenue = {
  code: ExpoVenueCode;
  name: string;
  short: string;
  nameEn: string;
  region: string;
  regionEn: string;
  address: string;
  lat: number;
  lng: number;
  image: string;
  imageCredit: string;
  homepage: string;
  phone: string;
  transit: string;
  parking: string;
  facilities: string;
};

export type ExpoGuide = {
  no: number;
  slug: string;
  name: string;
  nameEn: string;
  venueCode: ExpoVenueCode;
  venue: string;
  venueShort: string;
  venueEn: string;
  region: string;
  regionEn: string;
  month: ExpoMonth;
  monthKo: string;
  category: string;
  /** 2027년 공개 일정 문구 */ 
  dates2027: string;
  datesShort: string;
  /** 공식 일정이 공개되어 있는지 */ 
  datesConfirmed: boolean;
  startISO: string;
  endISO: string;
  hall: string;
  hours: string;
  fee: string;
  organizer: string;
  phone: string;
  homepage: string;
  address: string;
  lat: number;
  lng: number;
  cover: string;
  imageCredit: string;
  qrPng: string;
  qrSvg: string;
  tagline: string;
  summary: string[];
  highlights: string[];
  faq: ExpoFaq[];
  en: { summary: string };
  source: string;
  /** 일정이 전시장 공식 일정과 주최측 공지에서 다를 때의 안내 */ 
  note?: string;
};

export const expoVenues: Record<ExpoVenueCode, ExpoVenue> = {
  "kintex": {
    "code": "kintex",
    "name": "킨텍스 (KINTEX)",
    "short": "킨텍스",
    "nameEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "image": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "homepage": "https://www.kintex.com/",
    "phone": "031-995-8114",
    "transit": "지하철 3호선 대화역 2번 출구에서 도보 약 10분, 5번 출구에서 039·082·9700·8109번 등 버스로 이동할 수 있습니다. GTX-A 킨텍스역 5번 출구에서도 도보 15분 이내입니다. 제1전시장과 제2전시장은 별도 건물이니 행사 안내의 전시장·홀 번호를 먼저 확인하세요.",
    "parking": "제2전시장 지하주차장과 임시주차장을 이용합니다(제1전시장 주차장은 제3전시장 공사로 이용 중단). 승용차 기준 기본 20분 1,240원·추가 10분당 620원·일일 19,000원, 입차 후 20분 이내 출차는 무료입니다. 문의 031-995-7265(제2전시장).",
    "facilities": "전시장 내 편의점·카페·푸드코트 등 부대시설이 있고, 인근에 현대백화점·대형마트·숙박시설이 있습니다. 행사별 식음 운영은 주최측 안내를 확인하세요."
  },
  "coex": {
    "code": "coex",
    "name": "코엑스 (COEX)",
    "short": "코엑스",
    "nameEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "image": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "homepage": "https://www.coex.co.kr/",
    "phone": "02-6000-0114",
    "transit": "지하철 2호선 삼성역 5·6번 출구와 연결 통로로 바로 진입하거나, 9호선 봉은사역 7번 출구 연결 통로를 이용합니다. 7호선 청담역 2번 출구에서는 도보 약 10~15분입니다.",
    "parking": "승용차 15분당 1,500원·일일 60,000원, 입차 후 20분 이내 출차는 무료입니다(장애인·국가유공자 50% 할인). 카카오T 주차 모바일 결제 시 1시간 4,800원입니다. 문의 02-6002-7130.",
    "facilities": "코엑스몰·별마당도서관·현대백화점·아쿠아리움·호텔이 연결된 복합단지라 식사·쇼핑·대기 장소가 많습니다."
  },
  "bexco": {
    "code": "bexco",
    "name": "벡스코 (BEXCO)",
    "short": "벡스코",
    "nameEn": "BEXCO",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "address": "부산광역시 해운대구 APEC로 55",
    "lat": 35.1715714,
    "lng": 129.1360969,
    "image": "/expos/img/bexco.jpg",
    "imageCredit": "위키미디어 공용 'BEXCO in Busan, South Korea (iau2207a).jpg' (CC BY 4.0, BEXCO)",
    "homepage": "https://www.bexco.co.kr/",
    "phone": "051-740-7409",
    "transit": "부산 2호선 센텀시티역 1번 출구에서 제1전시장까지 도보 약 50m, 오디토리움을 지나 제2전시장까지 약 380m입니다. 2호선 벡스코(시립미술관)역 9번 출구로는 제1전시장 약 100m, 5번 출구로는 제2전시장 약 453m입니다. 동해선 벡스코역 1번 출구에서도 제1전시장까지 약 280m입니다.",
    "parking": "승용차 기준 10분당 450원·일일 15,000원(대형 900원·30,000원), 입차 후 15분 이내 출차는 무료입니다. 제1전시장과 제2전시장 주차장은 서로 연결되어 있지 않습니다.",
    "facilities": "센텀시티 복합단지에 있어 쇼핑몰·영화관·식당가·호텔이 가깝습니다."
  },
  "exco": {
    "code": "exco",
    "name": "엑스코 (EXCO)",
    "short": "엑스코",
    "nameEn": "EXCO",
    "region": "대구 북구",
    "regionEn": "Buk-gu, Daegu",
    "address": "대구광역시 북구 엑스코로 10",
    "lat": 35.9068632,
    "lng": 128.6132786,
    "image": "/expos/img/exco.jpg",
    "imageCredit": "위키미디어 공용 'Daegu EXCO 4.jpg' (퍼블릭 도메인)",
    "homepage": "https://www.exco.co.kr/",
    "phone": "053-601-5000",
    "transit": "가까운 지하철역이 없어 버스·택시가 편합니다. 버스 300·304·306·320·413·653·937·북구2 등이 엑스코에 접근합니다. KTX 동대구역에서 버스 약 30분·택시 약 15분, 대구국제공항에서 택시 약 20분입니다.",
    "parking": "서관 제1·제2주차장, 동관 제3주차장이 있으며 서로 연결되어 있지 않습니다. 최초 30분 1,350원·이후 10분당 450원·일일 최대 12,000원, 입차 후 20분 이내 출차는 무료입니다. 문의 053-601-5100.",
    "facilities": "서관과 동관은 따로 떨어져 있어 행사 홀(동관/서관)을 먼저 확인해야 합니다. 동관 주소는 대구 북구 유통단지로 110입니다. 인근에 식당가·카페가 있습니다."
  },
  "kdj": {
    "code": "kdj",
    "name": "김대중컨벤션센터",
    "short": "김대중컨벤션센터",
    "nameEn": "Kimdaejung Convention Center (KDJ)",
    "region": "광주 서구",
    "regionEn": "Seo-gu, Gwangju",
    "address": "전남광주통합특별시 서구 상무누리로 30",
    "lat": 35.1431981,
    "lng": 126.841324,
    "image": "/expos/img/kdj.jpg",
    "imageCredit": "위키미디어 공용 '김대중컨벤션센터.jpg' (CC BY-SA 4.0, 이강철)",
    "homepage": "https://kdjcenter.gjto.or.kr/",
    "phone": "062-611-2000",
    "transit": "광주 1호선 김대중컨벤션센터(마륵)역 5번 출구로 나와 직진 약 3분입니다. 버스는 '김대중컨벤션센터' 정류장(일곡 38·상무 64) 또는 '김대중컨벤션센터 후문' 정류장(마을 799)을 이용합니다.",
    "parking": "옥내주차장 480대, 야외1주차장 478대가 있고 야외2주차장(565대)은 시설 보수로 잠정 폐쇄 중입니다. 옥내 최초 30분 700원·이후 15분당 350원·일일 8,000원, 야외1 최초 30분 350원·이후 15분당 175원·일일 4,000원입니다.",
    "facilities": "광주 서구 상무지구 안에 있어 인근에 호텔·식당가·쇼핑시설이 있습니다."
  },
  "dcc": {
    "code": "dcc",
    "name": "대전컨벤션센터 (DCC)",
    "short": "대전컨벤션센터",
    "nameEn": "Daejeon Convention Center (DCC)",
    "region": "대전 유성",
    "regionEn": "Yuseong, Daejeon",
    "address": "대전광역시 유성구 엑스포로 107",
    "lat": 36.374991,
    "lng": 127.3917771,
    "image": "/expos/img/dcc.jpg",
    "imageCredit": "위키미디어 공용 '대전컨벤션센터.jpg' (CC BY-SA 4.0, Dr.JamesKwon)",
    "homepage": "https://www.dcckorea.or.kr/",
    "phone": "042-250-1100",
    "transit": "대전 1호선 정부청사역 4번 출구에서 618·705·707번 버스로 이동하거나, 대전역에서 택시 약 20분입니다. 급행3·121·705·707·911·특구1번 버스가 대전컨벤션센터·DCC종점에 정차합니다. 제1전시장(엑스포로 107)과 제2전시장(엑스포로 87)은 별도 건물이므로 홀 번호를 확인하세요.",
    "parking": "제1전시장(403대)·제2전시장(734대) 주차장이 있고 30분까지 무료, 이후 15분당 500원·하루 최대 10,000원입니다. 국가유공자·장애인·경차·친환경차는 50% 할인. 문의 042-250-1570.",
    "facilities": "한밭수목원·엑스포과학공원과 가깝고 인근에 호텔·식당가가 있습니다."
  }
}
export const expoGuides: readonly ExpoGuide[] = [
  {
    "no": 1,
    "slug": "daegu-donga-architecture-2027",
    "name": "2027 대구 동아 건축 박람회 / 대구 동아 가구 엑스포",
    "nameEn": "2027 Daegu DongA Architecture & Furniture Expo",
    "venueCode": "exco",
    "venue": "엑스코 (EXCO)",
    "venueShort": "엑스코",
    "venueEn": "EXCO",
    "region": "대구 북구",
    "regionEn": "Buk-gu, Daegu",
    "month": 1,
    "monthKo": "1월",
    "category": "건축·가구·인테리어",
    "dates2027": "2027년 1월 7일(목)~10일(일)",
    "datesShort": "1.7~10",
    "datesConfirmed": true,
    "startISO": "2027-01-07",
    "endISO": "2027-01-10",
    "hall": "엑스코 동관 6홀",
    "hours": "10:00~18:00 (일요일 17:30까지)",
    "fee": "1인 10,000원 (홈페이지 사전등록 시 무료 관람 초청장)",
    "organizer": "㈜동아전람",
    "phone": "02-780-0366",
    "homepage": "https://www.dong-afairs.co.kr/",
    "address": "대구광역시 북구 엑스코로 10",
    "lat": 35.9068632,
    "lng": 128.6132786,
    "cover": "/expos/img/exco.jpg",
    "imageCredit": "위키미디어 공용 'Daegu EXCO 4.jpg' (퍼블릭 도메인)",
    "qrPng": "/expos/qr/daegu-donga-architecture-2027.png",
    "qrSvg": "/expos/qr/daegu-donga-architecture-2027.svg",
    "tagline": "건축자재부터 가구까지, 대구 동아 건축·가구 박람회",
    "summary": [
      "건축·주택 자재와 가구 트렌드를 한자리에서 만나는 대구 지역 박람회입니다. 2027 대구 동아 건축 박람회 / 대구 동아 가구 엑스포는 1월 7일(목)부터 10일(일)까지 엑스코 동관 6홀에서 열립니다.",
      "같은 기간 동관 5홀의 동아 홈리빙·차·공예·스포츠·레저 박람회와 함께 열리며, 티켓 한 장으로 동시 개최 박람회를 모두 관람할 수 있습니다. 홈페이지 사전등록자는 무료 관람 초청장을 받습니다."
    ],
    "highlights": [
      "건축·주택 자재, 가구 트렌드 전시",
      "동관 6홀 + 동시 개최 5개 박람회",
      "티켓 한 장으로 동시 개최 박람회 관람",
      "홈페이지 사전등록 시 무료 초청장"
    ],
    "faq": [
      {
        "q": "2027 대구 동아 건축 박람회는 언제 열리나요?",
        "a": "2027년 1월 7일(목)~10일(일)까지 엑스코 동관 6홀에서 열립니다. 운영 시간은 10:00~18:00, 일요일은 17:30까지입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "1인 10,000원이며, 주최측 홈페이지에 사전등록하면 무료 관람 초청장을 받을 수 있습니다."
      }
    ],
    "en": {
      "summary": "The 2027 Daegu DongA Architecture Fair & Furniture Expo runs January 7–10, 2027 at EXCO East Hall 6."
    },
    "source": "주최측 공식 홈페이지(dong-afairs.co.kr)·엑스코 공식 일정, 2026-12-21 확인"
  },
  {
    "no": 2,
    "slug": "daegu-donga-homeliving-2027",
    "name": "2027 대구 동아 홈리빙&차·공예박람회 / 대구 동아 스포츠·레저·골프산업 박람회",
    "nameEn": "2027 Daegu DongA Home Living, Tea & Craft / Sports, Leisure & Golf Expo",
    "venueCode": "exco",
    "venue": "엑스코 (EXCO)",
    "venueShort": "엑스코",
    "venueEn": "EXCO",
    "region": "대구 북구",
    "regionEn": "Buk-gu, Daegu",
    "month": 1,
    "monthKo": "1월",
    "category": "리빙·공예·스포츠",
    "dates2027": "2027년 1월 7일(목)~10일(일)",
    "datesShort": "1.7~10",
    "datesConfirmed": true,
    "startISO": "2027-01-07",
    "endISO": "2027-01-10",
    "hall": "엑스코 동관 5홀",
    "hours": "10:00~18:00 (일요일 17:30까지)",
    "fee": "1인 10,000원 (홈페이지 사전등록 시 무료)",
    "organizer": "㈜동아전람",
    "phone": "02-780-0366",
    "homepage": "https://www.dong-afairs.co.kr/",
    "address": "대구광역시 북구 엑스코로 10",
    "lat": 35.9068632,
    "lng": 128.6132786,
    "cover": "/expos/img/exco.jpg",
    "imageCredit": "위키미디어 공용 'Daegu EXCO 4.jpg' (퍼블릭 도메인)",
    "qrPng": "/expos/qr/daegu-donga-homeliving-2027.png",
    "qrSvg": "/expos/qr/daegu-donga-homeliving-2027.svg",
    "tagline": "홈리빙·차·공예부터 스포츠·레저·골프까지",
    "summary": [
      "홈리빙과 차·공예, 스포츠·레저·골프산업을 함께 다루는 복합 박람회입니다. 2027 대구 동아 홈리빙&차·공예박람회 / 스포츠·레저·골프산업 박람회는 1월 7일(목)부터 10일(일)까지 엑스코 동관 5홀에서 열립니다.",
      "같은 기간 동관 6홀에서 열리는 건축·가구 박람회와 함께 개최되며, 티켓 한 장으로 모든 동시 개최 박람회를 관람할 수 있습니다."
    ],
    "highlights": [
      "홈리빙·차·공예 전시",
      "스포츠·레저·골프산업 전시",
      "동관 5홀 + 동시 개최 박람회 통합 관람",
      "사전등록 시 무료 초청장"
    ],
    "faq": [
      {
        "q": "2027 대구 동아 홈리빙&차·공예박람회는 언제 열리나요?",
        "a": "2027년 1월 7일(목)~10일(일)까지 엑스코 동관 5홀에서 열립니다. 운영 시간은 10:00~18:00, 일요일은 17:30까지입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "1인 10,000원이며, 홈페이지 사전등록 시 무료입니다. 티켓 한 장으로 동시 개최 박람회를 모두 관람할 수 있습니다."
      }
    ],
    "en": {
      "summary": "The 2027 Daegu DongA Home Living, Tea & Craft and Sports, Leisure & Golf Expo runs January 7–10, 2027 at EXCO East Hall 5."
    },
    "source": "엑스코 공식 행사 상세(schedule_view), 2026-12-21 확인"
  },
  {
    "no": 3,
    "slug": "daegu-pet-fair-2027",
    "name": "2027 대구펫페어",
    "nameEn": "Daegu Pet Fair 2027",
    "venueCode": "exco",
    "venue": "엑스코 (EXCO)",
    "venueShort": "엑스코",
    "venueEn": "EXCO",
    "region": "대구 북구",
    "regionEn": "Buk-gu, Daegu",
    "month": 1,
    "monthKo": "1월",
    "category": "반려동물·펫",
    "dates2027": "2027년 1월 8일(금)~10일(일)",
    "datesShort": "1.8~10",
    "datesConfirmed": true,
    "startISO": "2027-01-08",
    "endISO": "2027-01-10",
    "hall": "엑스코 서관 1홀",
    "hours": "10:00~18:00",
    "fee": "사전등록 무료 · 현장 5,000원",
    "organizer": "㈜동인전람, ㈜페어스커뮤니케이션즈 (주관 ㈜페어스커뮤니케이션즈, ㈜더플랜비컴퍼니)",
    "phone": "070-8098-5264 / 070-8065-7496",
    "homepage": "주최측 공지 확인",
    "address": "대구광역시 북구 엑스코로 10",
    "lat": 35.9068632,
    "lng": 128.6132786,
    "cover": "/expos/img/exco.jpg",
    "imageCredit": "위키미디어 공용 'Daegu EXCO 4.jpg' (퍼블릭 도메인)",
    "qrPng": "/expos/qr/daegu-pet-fair-2027.png",
    "qrSvg": "/expos/qr/daegu-pet-fair-2027.svg",
    "tagline": "대구·경북 반려동물 박람회",
    "summary": [
      "대구·경북 지역 반려동물 박람회인 대구펫페어의 2027년 행사입니다. 1월 8일(금)부터 10일(일)까지 엑스코 서관 1홀에서 열립니다.",
      "사료·간식·영양제 등 식품, 의류·용품, 미용·훈련·헬스케어·펫포토 등 서비스까지 전시되며, 사전등록 시 무료·현장 결제는 5,000원입니다."
    ],
    "highlights": [
      "사료·간식·영양제 등 펫 식품",
      "의류·용품·미용·훈련·헬스케어 서비스",
      "사전등록 무료 · 현장 5,000원",
      "엑스코 서관 1홀에서 3일간 진행"
    ],
    "faq": [
      {
        "q": "2027 대구펫페어는 언제 열리나요?",
        "a": "2027년 1월 8일(금)~10일(일)까지 엑스코 서관 1홀에서 열립니다. 운영 시간은 10:00~18:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "사전등록 시 무료이며, 현장 결제는 5,000원입니다."
      }
    ],
    "en": {
      "summary": "Daegu Pet Fair 2027 runs January 8–10, 2027 at EXCO West Hall 1."
    },
    "source": "엑스코 공식 행사 상세(code=P_YEUJ01756), 2026-12-21 확인"
  },
  {
    "no": 4,
    "slug": "wedex-korea-2027",
    "name": "제67회 춘추계 웨덱스코리아 웨딩박람회",
    "nameEn": "The 67th Wedex Korea Wedding Fair",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 1,
    "monthKo": "1월",
    "category": "웨딩·결혼준비",
    "dates2027": "2027년 1월 9일(토)~10일(일)",
    "datesShort": "1.9~10",
    "datesConfirmed": true,
    "startISO": "2027-01-09",
    "endISO": "2027-01-10",
    "hall": "코엑스 Hall B2",
    "hours": "10:00~20:00",
    "fee": "사전신청 시 무료",
    "organizer": "서울전람㈜ (주관 ㈜웨덱스웨딩, ㈜위네트워크)",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.weddex.com/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/wedex-korea-2027.png",
    "qrSvg": "/expos/qr/wedex-korea-2027.svg",
    "tagline": "결혼준비 필수 코스, 웨덱스 웨딩박람회",
    "summary": [
      "웨딩홀·스튜디오·드레스·메이크업·예물·예복·한복·허니문·신혼인테리어까지 결혼준비 전 분야를 한자리에서 상담하는 웨딩박람회입니다. 제67회 춘추계 웨덱스코리아는 2027년 1월 9일(토)~10일(일) 코엑스 Hall B2에서 열립니다.",
      "코엑스 공식 전시 안내 기준 운영 시간은 10:00~20:00이며, 사전신청 시 무료로 입장할 수 있습니다."
    ],
    "highlights": [
      "웨딩홀·스튜디오·드레스·메이크업 상담",
      "예물·예복·한복·허니문·신혼인테리어",
      "사전신청 시 무료 입장",
      "코엑스 Hall B2에서 이틀간 진행"
    ],
    "faq": [
      {
        "q": "제67회 웨덱스코리아는 언제 열리나요?",
        "a": "2027년 1월 9일(토)~10일(일) 코엑스 Hall B2에서 열립니다. 운영 시간은 10:00~20:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "사전신청 시 무료로 입장할 수 있습니다."
      }
    ],
    "en": {
      "summary": "The 67th Wedex Korea Wedding Fair takes place January 9–10, 2027 at COEX Hall B2, covering wedding halls, studios, dresses, makeup and honeymoon services."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 5,
    "slug": "moms-holic-baby-fair-2027",
    "name": "2027 맘스홀릭베이비 페어",
    "nameEn": "2027 Momsholic Baby Fair",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 1,
    "monthKo": "1월",
    "category": "임신·출산·육아",
    "dates2027": "2027년 1월 14일(목)~17일(일)",
    "datesShort": "1.14~17",
    "datesConfirmed": true,
    "startISO": "2027-01-14",
    "endISO": "2027-01-17",
    "hall": "코엑스 Hall A",
    "hours": "10:00~18:00",
    "fee": "무료",
    "organizer": "맘스홀릭베이비 (주관 ㈜엠씨커뮤니케이션즈)",
    "phone": "주최측 공지 확인",
    "homepage": "https://momsholic-babyfair.com/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/moms-holic-baby-fair-2027.png",
    "qrSvg": "/expos/qr/moms-holic-baby-fair-2027.svg",
    "tagline": "임신·출산·육아용품과 영유아 교육을 한자리에",
    "summary": [
      "임신·출산·육아용품과 영유아 교육 정보를 한자리에서 만나는 베이비 페어입니다. 2027 맘스홀릭베이비 페어는 1월 14일(목)부터 17일(일)까지 코엑스 Hall A에서 열립니다.",
      "코엑스 공식 전시 안내 기준 운영 시간은 10:00~18:00이며 입장료는 무료입니다."
    ],
    "highlights": [
      "임신·출산·육아용품 전시",
      "영유아 교육 정보",
      "무료 입장",
      "코엑스 Hall A에서 4일간 진행"
    ],
    "faq": [
      {
        "q": "2027 맘스홀릭베이비 페어는 언제 열리나요?",
        "a": "2027년 1월 14일(목)~17일(일)까지 코엑스 Hall A에서 열립니다. 운영 시간은 10:00~18:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "코엑스 공식 안내 기준 입장료는 무료입니다."
      }
    ],
    "en": {
      "summary": "2027 Momsholic Baby Fair runs January 14–17, 2027 at COEX Hall A, with pregnancy, childbirth and parenting products and early-childhood education."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 6,
    "slug": "gwangju-baby-kids-fair-2027",
    "name": "광주베이비&키즈페어 2027",
    "nameEn": "Gwangju Baby & Kids Fair 2027",
    "venueCode": "kdj",
    "venue": "김대중컨벤션센터",
    "venueShort": "김대중컨벤션센터",
    "venueEn": "Kimdaejung Convention Center (KDJ)",
    "region": "광주 서구",
    "regionEn": "Seo-gu, Gwangju",
    "month": 1,
    "monthKo": "1월",
    "category": "임신·출산·육아",
    "dates2027": "2027년 1월 14일(목)~17일(일)",
    "datesShort": "1.14~17",
    "datesConfirmed": true,
    "startISO": "2027-01-14",
    "endISO": "2027-01-17",
    "hall": "김대중컨벤션센터 (전시홀은 주최측 공지 확인)",
    "hours": "10:00~18:00",
    "fee": "사전등록 시 무료 (일반 현장 입장료는 주최측 공지 확인)",
    "organizer": "아이오케이 에이전시",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.iokbaby.co.kr/fair1/",
    "address": "전남광주통합특별시 서구 상무누리로 30",
    "lat": 35.1431981,
    "lng": 126.841324,
    "cover": "/expos/img/kdj.jpg",
    "imageCredit": "위키미디어 공용 '김대중컨벤션센터.jpg' (CC BY-SA 4.0, 이강철)",
    "qrPng": "/expos/qr/gwangju-baby-kids-fair-2027.png",
    "qrSvg": "/expos/qr/gwangju-baby-kids-fair-2027.svg",
    "tagline": "광주·전남 예비 부모를 위한 베이비&키즈 박람회",
    "summary": [
      "임신·출산·육아용품과 정보를 만나는 광주베이비&키즈페어 2027은 1월 14일(목)부터 17일(일)까지 김대중컨벤션센터에서 열립니다.",
      "주최측 공개 기준 100개사 300부스 규모이며, 운영 시간은 10:00~18:00, 사전등록하면 무료로 입장할 수 있습니다."
    ],
    "highlights": [
      "100개사·300부스 규모(주최측 공개 기준)",
      "임신·출산·육아용품과 정보",
      "사전등록 시 무료 입장",
      "김대중컨벤션센터에서 4일간 진행"
    ],
    "faq": [
      {
        "q": "광주베이비&키즈페어 2027은 언제 열리나요?",
        "a": "2027년 1월 14일(목)~17일(일)까지 김대중컨벤션센터에서 열립니다. 운영 시간은 10:00~18:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "사전등록하면 무료로 입장할 수 있습니다. 현장 입장료는 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "summary": "Gwangju Baby & Kids Fair 2027 runs January 14–17, 2027 at Kimdaejung Convention Center."
    },
    "source": "주최측 공식 홈페이지(iokbaby.co.kr), 2026-12-21 확인"
  },
  {
    "no": 7,
    "slug": "boardgame-family-park-2027",
    "name": "코리아보드게임즈 패밀리 파크 2027",
    "nameEn": "Korea Boardgames Family Park 2027",
    "venueCode": "kintex",
    "venue": "킨텍스 (KINTEX)",
    "venueShort": "킨텍스",
    "venueEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "month": 1,
    "monthKo": "1월",
    "category": "보드게임·가족·체험",
    "dates2027": "2027년 1월 15일(금)~24일(일)",
    "datesShort": "1.15~24",
    "datesConfirmed": true,
    "startISO": "2027-01-15",
    "endISO": "2027-01-24",
    "hall": "킨텍스 제2전시장 10A홀",
    "hours": "10:00~18:00 (입장 마감 17:00) · 일요일 10:00~17:00 (입장 마감 16:00)",
    "fee": "온라인 예매 평일 15,400원~·주말 18,700원~ · 현장 22,000원 · 오후권(15시부터) 10,000원",
    "organizer": "코리아보드게임즈",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.koreaboardgames.com/",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "cover": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "qrPng": "/expos/qr/boardgame-family-park-2027.png",
    "qrSvg": "/expos/qr/boardgame-family-park-2027.svg",
    "tagline": "보드게임으로 채운 초대형 실내 가족 놀이공원",
    "summary": [
      "킨텍스에서 열리는 실내 보드게임 체험 행사로, 보드게임·그래비트랙스·큐브·핫휠·퍼즐 등을 가족이 함께 체험할 수 있습니다. 2027년 행사는 1월 15일(금)부터 24일(일)까지 10일간 제2전시장 10A홀에서 열립니다.",
      "킨텍스 공식 안내에 따르면 '시작의 마을', '모험의 언덕', '판타스트라 음악관', '미스테리 클럽', '과학탐험관', '레이싱파크' 등 테마 구역이 운영되며, 오후 3시부터 입장하는 오후권도 있습니다."
    ],
    "highlights": [
      "보드게임·그래비트랙스·큐브·핫휠 체험",
      "테마 구역 18종(공식 안내 기준)",
      "오후 3시부터 입장하는 오후권 10,000원",
      "10일간 진행(1월 15일~24일)"
    ],
    "faq": [
      {
        "q": "코리아보드게임즈 패밀리 파크 2027은 언제 열리나요?",
        "a": "2027년 1월 15일(금)~24일(일)까지 10일간 킨텍스 제2전시장 10A홀에서 열립니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "킨텍스 공식 안내 기준 온라인 예매는 평일 15,400원~·주말 18,700원~, 현장 구매는 22,000원이며 오후 3시부터 입장하는 오후권은 10,000원입니다. 기간별 할인 요금은 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "summary": "Korea Boardgames Family Park 2027 is a 10-day indoor board game family festival at KINTEX Hall 10A (2nd Exhibition Hall), January 15–24, 2027."
    },
    "source": "킨텍스 공식 행사 상세(seq=26091610), 2026-12-21 확인"
  },
  {
    "no": 8,
    "slug": "mypetfair-2027-ilsan",
    "name": "마이펫페어 2027 일산 Part 1",
    "nameEn": "MYPETFAIR 2027 Ilsan Part 1",
    "venueCode": "kintex",
    "venue": "킨텍스 (KINTEX)",
    "venueShort": "킨텍스",
    "venueEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "month": 1,
    "monthKo": "1월",
    "category": "반려동물·펫",
    "dates2027": "2027년 1월 15일(금)~17일(일)",
    "datesShort": "1.15~17",
    "datesConfirmed": true,
    "startISO": "2027-01-15",
    "endISO": "2027-01-17",
    "hall": "킨텍스 제2전시장 7홀",
    "hours": "10:00~18:00 (입장 마감 17:30)",
    "fee": "사전등록 무료 · 현장 성인 10,000원 · 중·고등학생 5,000원 (초등학생 이하·65세 이상·장애인 무료)",
    "organizer": "㈜마이팀페어스",
    "phone": "02-6204-3577",
    "homepage": "https://www.mypetfair.co.kr/",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "cover": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "qrPng": "/expos/qr/mypetfair-2027-ilsan.png",
    "qrSvg": "/expos/qr/mypetfair-2027-ilsan.svg",
    "tagline": "반려동물과 반려인이 함께 즐기는 펫 축제",
    "summary": [
      "반려동물 식품·용품·헬스케어·펫테크·아웃도어·반려생활 서비스까지 펫 산업 전반을 한자리에서 만나는 반려동물 전문 박람회입니다. 2027년 일산 Part 1은 1월 15일(금)부터 17일(일)까지 킨텍스 제2전시장 7홀에서 열립니다.",
      "주최측 공개 기준 220개사·330부스 규모로, 반려동물과 함께 관람하며 브랜드를 비교하고 체험할 수 있는 부스가 마련됩니다. 사전등록하면 무료로 입장할 수 있습니다."
    ],
    "highlights": [
      "반려동물 식품·용품 브랜드 비교·구매",
      "헬스케어·펫테크·아웃도어 체험 부스",
      "220개사·330부스 규모(주최측 공개 기준)",
      "사전등록 시 무료 입장"
    ],
    "faq": [
      {
        "q": "마이펫페어 2027 일산은 언제, 어디서 열리나요?",
        "a": "2027년 1월 15일(금)~17일(일)까지 3일간 킨텍스 제2전시장 7홀에서 열립니다. 운영 시간은 10:00~18:00, 입장 마감은 17:30입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "사전등록자는 무료이고, 현장에서는 성인 10,000원·중·고등학생 5,000원입니다. 초등학생 이하, 65세 이상, 장애인(복지카드 소지자)은 무료입니다."
      }
    ],
    "en": {
      "summary": "MYPETFAIR 2027 Ilsan Part 1 is a pet exhibition at KINTEX Hall 7 (2nd Exhibition Hall) from January 15 to 17, 2027, with pet food, supplies, healthcare, pet-tech and experience booths."
    },
    "source": "주최측 공식 홈페이지(mypetfair.co.kr), 2026-12-21 확인"
  },
  {
    "no": 9,
    "slug": "hotel-fair-2027",
    "name": "2027 호텔페어",
    "nameEn": "Hotel Fair 2027",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 1,
    "monthKo": "1월",
    "category": "호텔·숙박산업",
    "dates2027": "2027년 1월 20일(수)~22일(금)",
    "datesShort": "1.20~22",
    "datesConfirmed": true,
    "startISO": "2027-01-20",
    "endISO": "2027-01-22",
    "hall": "코엑스 Hall D",
    "hours": "10:00~17:00",
    "fee": "현장 20,000원 · 사전등록 시 무료",
    "organizer": "㈜메쎄이상",
    "phone": "주최측 공지 확인",
    "homepage": "https://hotelfair.co.kr/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/hotel-fair-2027.png",
    "qrSvg": "/expos/qr/hotel-fair-2027.svg",
    "tagline": "호텔·리조트·숙박 산업 전 분야를 아우르는 전문 전시회",
    "summary": [
      "호텔페어는 국내 유일의 호텔·리조트·숙박 산업 전문 전시회로, 호텔 운영과 인테리어·시설·운영 솔루션, 서비스·F&B, IT·스마트 호스피탈리티 등 호텔 산업 전 분야를 다룹니다. 2027년 행사는 1월 20일(수)부터 22일(금)까지 코엑스 Hall D에서 열립니다.",
      "코엑스 공식 전시 안내 기준 운영 시간은 10:00~17:00이며, 사전등록 시 무료·현장 입장 20,000원입니다."
    ],
    "highlights": [
      "호텔·리조트·숙박 산업 전문 전시",
      "인테리어·시설·운영 솔루션, F&B, 스마트 호스피탈리티",
      "사전등록 시 무료 입장",
      "코엑스 Hall D에서 3일간 진행"
    ],
    "faq": [
      {
        "q": "2027 호텔페어는 언제, 어디서 열리나요?",
        "a": "2027년 1월 20일(수)~22일(금)까지 코엑스 Hall D에서 열립니다. 운영 시간은 10:00~17:00입니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "현장 입장료는 20,000원이고, 사전등록 시 무료입니다."
      }
    ],
    "en": {
      "summary": "Hotel Fair 2027 is Korea's hotel and lodging industry exhibition at COEX Hall D, January 20–22, 2027."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 10,
    "slug": "seoul-health-industry-expo-2027",
    "name": "제11회 서울 건강산업 박람회",
    "nameEn": "The 11th Seoul Health Industry Expo",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 1,
    "monthKo": "1월",
    "category": "건강·헬스케어",
    "dates2027": "2027년 1월 21일(목)~24일(일)",
    "datesShort": "1.21~24",
    "datesConfirmed": true,
    "startISO": "2027-01-21",
    "endISO": "2027-01-24",
    "hall": "코엑스 Hall B2",
    "hours": "10:00~17:30",
    "fee": "10,000원 (홈페이지 사전등록 시 무료)",
    "organizer": "㈜동아전람",
    "phone": "02-780-0366",
    "homepage": "https://www.dong-afairs.co.kr",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/seoul-health-industry-expo-2027.png",
    "qrSvg": "/expos/qr/seoul-health-industry-expo-2027.svg",
    "tagline": "건강관리용품부터 헬스케어까지, 서울 건강산업 박람회",
    "summary": [
      "건강관리용품과 보조기기, 건강기능식품·음료, 다이어트 용품, 헬스·운동용품, 의료기기, 수면·힐링케어 제품 등을 한자리에서 만나는 건강 박람회입니다. 제11회 서울 건강산업 박람회는 1월 21일(목)부터 24일(일)까지 코엑스 Hall B2에서 열립니다.",
      "코엑스 공식 전시 안내 기준 입장료는 10,000원이며, 홈페이지 사전등록 시 무료입니다."
    ],
    "highlights": [
      "건강관리용품·보조기기·의료기기",
      "건강기능식품·다이어트·헬스케어",
      "수면·힐링케어·마인드케어",
      "홈페이지 사전등록 시 무료"
    ],
    "faq": [
      {
        "q": "제11회 서울 건강산업 박람회는 언제 열리나요?",
        "a": "2027년 1월 21일(목)~24일(일)까지 코엑스 Hall B2에서 열립니다. 운영 시간은 10:00~17:30입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "입장료는 10,000원이며, 홈페이지 사전등록 시 무료입니다."
      }
    ],
    "en": {
      "summary": "The 11th Seoul Health Industry Expo runs January 21–24, 2027 at COEX Hall B2, featuring health products, medical devices and wellness services."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 11,
    "slug": "cafe-dessert-fair-2027",
    "name": "카페디저트페어 2027 (카디페)",
    "nameEn": "Cafe Dessert Fair 2027 (CDF)",
    "venueCode": "kintex",
    "venue": "킨텍스 (KINTEX)",
    "venueShort": "킨텍스",
    "venueEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "month": 1,
    "monthKo": "1월",
    "category": "카페·디저트·창업",
    "dates2027": "2027년 1월 21일(목)~24일(일)",
    "datesShort": "1.21~24",
    "datesConfirmed": true,
    "startISO": "2027-01-21",
    "endISO": "2027-01-24",
    "hall": "킨텍스 제2전시장 7홀",
    "hours": "10:00~18:00 (일요일 17:00까지)",
    "fee": "사전등록 무료(1월 20일까지) · 현장 일반인 15,000원 · 커피·유관업계 종사자 명함 제출 시 무료",
    "organizer": "㈜유아림",
    "phone": "02-2236-2715",
    "homepage": "https://www.cafedessertfair.com/",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "cover": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "qrPng": "/expos/qr/cafe-dessert-fair-2027.png",
    "qrSvg": "/expos/qr/cafe-dessert-fair-2027.svg",
    "tagline": "커피 원두부터 디저트·카페 창업 정보까지",
    "summary": [
      "커피 원두·생두, 디저트, 음료, 카페 장비·부자재, 카페 창업 정보까지 카페·디저트 업계 전반을 다루는 전문 박람회입니다. 2027년 행사는 1월 21일(목)부터 24일(일)까지 4일간 킨텍스 제2전시장 7홀에서 열립니다.",
      "바이어와 창업 예정자, 일반 관람객을 함께 대상으로 하며, 1월 20일까지 사전등록하면 무료로 입장할 수 있습니다. 주최·주관은 ㈜유아림입니다."
    ],
    "highlights": [
      "커피 원두·생두·디저트 브랜드 전시",
      "카페 창업·프랜차이즈 정보",
      "유관업계 종사자 무료 입장(명함 제출)",
      "1월 20일까지 사전등록 무료"
    ],
    "faq": [
      {
        "q": "카페디저트페어 2027은 언제 열리나요?",
        "a": "2027년 1월 21일(목)~24일(일)까지 4일간 킨텍스 제2전시장 7홀에서 열립니다. 일요일은 17:00까지 운영합니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "1월 20일까지 사전등록하면 무료이고, 현장 일반인은 15,000원입니다. 커피·유관업계 종사자는 명함을 제출하면 무료입니다."
      }
    ],
    "en": {
      "summary": "Cafe Dessert Fair 2027 runs January 21–24, 2027 at KINTEX Hall 7 (2nd Exhibition Hall), covering coffee beans, desserts, cafe equipment and startup information."
    },
    "source": "주최측 공식 홈페이지(cafedessertfair.com), 2026-12-21 확인"
  },
  {
    "no": 12,
    "slug": "busan-pet-show-2027-s1",
    "name": "2027 부산펫쇼 시즌1",
    "nameEn": "Busan Pet Show 2027 Season 1",
    "venueCode": "bexco",
    "venue": "벡스코 (BEXCO)",
    "venueShort": "벡스코",
    "venueEn": "BEXCO",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "month": 1,
    "monthKo": "1월",
    "category": "반려동물·펫",
    "dates2027": "2027년 1월 22일(금)~24일(일)",
    "datesShort": "1.22~24",
    "datesConfirmed": true,
    "startISO": "2027-01-22",
    "endISO": "2027-01-24",
    "hall": "벡스코 제2전시장 4홀",
    "hours": "10:00~18:00",
    "fee": "정가 7,000원 · 1월 21일까지 사전등록 무료 · 1월 22일부터 사전·현장등록 5,000원 (초등학생 이하·65세 이상 무료)",
    "organizer": "KNN (주관 ㈜미래전람)",
    "phone": "02-6949-5434",
    "homepage": "https://www.busanpetshow.co.kr/",
    "address": "부산광역시 해운대구 APEC로 55",
    "lat": 35.1715714,
    "lng": 129.1360969,
    "cover": "/expos/img/bexco.jpg",
    "imageCredit": "위키미디어 공용 'BEXCO in Busan, South Korea (iau2207a).jpg' (CC BY 4.0, BEXCO)",
    "qrPng": "/expos/qr/busan-pet-show-2027-s1.png",
    "qrSvg": "/expos/qr/busan-pet-show-2027-s1.svg",
    "tagline": "부산·경남 반려동물 박람회, 부산펫쇼 시즌1",
    "summary": [
      "부산·경남 지역 반려동물 박람회인 부산펫쇼의 2027년 시즌1 행사입니다. 1월 22일(금)부터 24일(일)까지 벡스코 제2전시장 4홀에서 열립니다.",
      "주최측 안내 기준 운영 시간은 10:00~18:00이며, 1월 21일까지 사전등록하면 무료, 1월 22일부터는 5,000원입니다. 초등학생 이하와 65세 이상(1960년 이전 출생자)은 무료입니다."
    ],
    "highlights": [
      "반려동물 용품·식품·서비스 브랜드 전시",
      "부산·경남 지역 반려동물 박람회",
      "1월 21일까지 사전등록 무료",
      "벡스코 제2전시장 4홀에서 3일간 진행"
    ],
    "faq": [
      {
        "q": "2027 부산펫쇼 시즌1은 언제 열리나요?",
        "a": "2027년 1월 22일(금)~24일(일)까지 벡스코 제2전시장 4홀에서 열립니다. 운영 시간은 10:00~18:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "정가는 7,000원이며 1월 21일까지 사전등록하면 무료입니다. 1월 22일부터는 5,000원이고, 초등학생 이하·65세 이상은 무료입니다."
      }
    ],
    "en": {
      "summary": "Busan Pet Show 2027 Season 1 takes place January 22–24, 2027 at BEXCO Hall 4 (2nd Exhibition Hall)."
    },
    "source": "주최측 공식 홈페이지(busanpetshow.co.kr), 2026-12-21 확인"
  },
  {
    "no": 13,
    "slug": "korea-education-expo-2027",
    "name": "2027 대한민국 교육박람회",
    "nameEn": "Korea Education Expo 2027",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 1,
    "monthKo": "1월",
    "category": "교육·에듀테크",
    "dates2027": "2027년 1월 27일(수)~29일(금)",
    "datesShort": "1.27~29",
    "datesConfirmed": true,
    "startISO": "2027-01-27",
    "endISO": "2027-01-29",
    "hall": "코엑스 Hall A",
    "hours": "10:00~17:00 (입장 마감 16:30)",
    "fee": "사전등록 성인 8,000원·학생 5,000원 · 현장 성인 15,000원·학생 10,000원 (사전등록 마감 1월 25일 오후 6시)",
    "organizer": "(사)한국교육녹색환경연구원, 엑스포럼",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.educationkorea.kr/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/korea-education-expo-2027.png",
    "qrSvg": "/expos/qr/korea-education-expo-2027.svg",
    "tagline": "‘교육이 미래다’ — 아시아 최대 규모 교육·에듀테크 전문 전시회",
    "summary": [
      "2004년 국내 최초의 교육종합박람회로 시작해 24회를 맞은 교육·에듀테크 전문 전시회입니다. 2027년에는 '교육이 미래다'를 주제로 에듀테크와 스마트 스쿨, 평생·직업교육, 조기·초등교육, 글로벌 파빌리온 등 교육 전 분야의 최신 제품과 서비스를 선보입니다.",
      "2027 대한민국 교육박람회는 1월 27일(수)부터 29일(금)까지 코엑스 Hall A에서 열립니다. 사전등록은 1월 25일 오후 6시까지이며, 사전등록 요금이 현장등록보다 저렴합니다."
    ],
    "highlights": [
      "에듀테크·스마트 스쿨",
      "평생·직업교육, 조기·초등교육",
      "글로벌 파빌리온",
      "사전등록 마감 1월 25일 오후 6시"
    ],
    "faq": [
      {
        "q": "2027 대한민국 교육박람회는 언제 열리나요?",
        "a": "2027년 1월 27일(수)~29일(금)까지 코엑스 Hall A에서 열립니다. 운영 시간은 10:00~17:00, 입장 마감은 16:30입니다."
      },
      {
        "q": "입장권은 얼마인가요?",
        "a": "사전등록은 성인 8,000원·학생 5,000원, 현장등록은 성인 15,000원·학생 10,000원입니다. 사전등록은 1월 25일 오후 6시에 마감됩니다."
      }
    ],
    "en": {
      "summary": "Korea Education Expo 2027 is Asia's major education and edutech exhibition at COEX Hall A, January 27–29, 2027."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 14,
    "slug": "busan-baby-fair-2027",
    "name": "제42회 부산 베이비페어&유아교육전",
    "nameEn": "42nd Busan Baby Fair & Kids Education Show",
    "venueCode": "bexco",
    "venue": "벡스코 (BEXCO)",
    "venueShort": "벡스코",
    "venueEn": "BEXCO",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "month": 1,
    "monthKo": "1월",
    "category": "임신·출산·육아",
    "dates2027": "2027년 1월 28일(목)~31일(일)",
    "datesShort": "1.28~31",
    "datesConfirmed": true,
    "startISO": "2027-01-28",
    "endISO": "2027-01-31",
    "hall": "벡스코 제2전시장 4홀",
    "hours": "10:00~18:00",
    "fee": "사전등록 무료 · 현장등록 5,000원 (임산부·육아 중인 가족 무료)",
    "organizer": "㈜블루케이, ㈜앤유",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.kidsedufair.co.kr/",
    "address": "부산광역시 해운대구 APEC로 55",
    "lat": 35.1715714,
    "lng": 129.1360969,
    "cover": "/expos/img/bexco.jpg",
    "imageCredit": "위키미디어 공용 'BEXCO in Busan, South Korea (iau2207a).jpg' (CC BY 4.0, BEXCO)",
    "qrPng": "/expos/qr/busan-baby-fair-2027.png",
    "qrSvg": "/expos/qr/busan-baby-fair-2027.svg",
    "tagline": "부산 베이비페어&유아교육전, 42회를 맞이한 임신·육아 박람회",
    "summary": [
      "임신·출산·육아용품과 유아교육 정보를 만나는 부산 베이비페어&유아교육전의 42번째 행사입니다. 2027년 1월 28일(목)부터 31일(일)까지 벡스코 제2전시장 4홀에서 열립니다.",
      "주최측 공개 기준 8,208㎡ 규모이며, 온라인·초대권 사전등록자는 무료, 현장등록자는 5,000원입니다. 임산부와 육아 중인 가족은 무료입니다."
    ],
    "highlights": [
      "임신·출산·육아용품과 유아교육",
      "8,208㎡ 규모(주최측 공개 기준)",
      "사전등록 무료 · 현장 5,000원",
      "벡스코 제2전시장 4홀에서 4일간 진행"
    ],
    "faq": [
      {
        "q": "제42회 부산 베이비페어&유아교육전은 언제 열리나요?",
        "a": "2027년 1월 28일(목)~31일(일)까지 벡스코 제2전시장 4홀에서 열립니다. 운영 시간은 10:00~18:00입니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "온라인·초대권 사전등록자는 무료, 현장등록자는 5,000원입니다. 임산부와 육아 중인 가족은 무료입니다."
      }
    ],
    "en": {
      "summary": "The 42nd Busan Baby Fair & Kids Education Show runs January 28–31, 2027 at BEXCO Hall 4 (2nd Exhibition Hall)."
    },
    "source": "주최측 공식 홈페이지(kidsedufair.co.kr), 2026-12-21 확인"
  },
  {
    "no": 15,
    "slug": "kpet-fair-daejeon-2027",
    "name": "2027 케이펫페어 대전",
    "nameEn": "2027 K-PET FAIR Daejeon",
    "venueCode": "dcc",
    "venue": "대전컨벤션센터 (DCC)",
    "venueShort": "대전컨벤션센터",
    "venueEn": "Daejeon Convention Center (DCC)",
    "region": "대전 유성",
    "regionEn": "Yuseong, Daejeon",
    "month": 1,
    "monthKo": "1월",
    "category": "반려동물·펫",
    "dates2027": "2027년 1월 29일(금)~31일(일)",
    "datesShort": "1.29~31",
    "datesConfirmed": true,
    "startISO": "2027-01-29",
    "endISO": "2027-01-31",
    "hall": "대전컨벤션센터 제2전시장 1~4홀",
    "hours": "10:00~18:00 (입장 마감 17:30)",
    "fee": "정가 10,000원 · 1월 28일까지 사전등록 시 무료 (16세 이하·66세 이상·장애인·국가유공자 등 무료)",
    "organizer": "(사)한국펫사료협회 (주관 ㈜메쎄이상)",
    "phone": "주최측 공지 확인",
    "homepage": "https://k-pet.co.kr/",
    "address": "대전광역시 유성구 엑스포로 107",
    "lat": 36.374991,
    "lng": 127.3917771,
    "cover": "/expos/img/dcc.jpg",
    "imageCredit": "위키미디어 공용 '대전컨벤션센터.jpg' (CC BY-SA 4.0, Dr.JamesKwon)",
    "qrPng": "/expos/qr/kpet-fair-daejeon-2027.png",
    "qrSvg": "/expos/qr/kpet-fair-daejeon-2027.svg",
    "tagline": "대한민국 펫산업박람회, 2027년 첫 행사는 대전에서",
    "summary": [
      "반려동물 사료와 간식, 방한용품, 건강관리 제품, 실내 놀이용품 등을 한자리에서 비교하는 반려동물 박람회입니다. 2027 케이펫페어 대전은 1월 29일(금)부터 31일(일)까지 대전컨벤션센터 제2전시장 1~4홀에서 열립니다.",
      "주최측 안내 기준 운영 시간은 10:00~18:00(입장 마감 17:30)이며, 1월 28일까지 사전등록하면 3일간 무료로 입장할 수 있습니다. 반려견 동반 입장이 가능합니다(목줄 필수)."
    ],
    "highlights": [
      "반려동물 사료·간식·건강관리 제품",
      "1월 28일까지 사전등록 시 3일 무료",
      "반려견 동반 입장 가능(목줄 필수)",
      "대전컨벤션센터 제2전시장 1~4홀"
    ],
    "faq": [
      {
        "q": "2027 케이펫페어 대전은 언제 열리나요?",
        "a": "2027년 1월 29일(금)~31일(일)까지 대전컨벤션센터 제2전시장 1~4홀에서 열립니다. 운영 시간은 10:00~18:00(입장 마감 17:30)입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "정가 10,000원이며, 1월 28일 23:59까지 사전등록하면 3일간 무료로 입장할 수 있습니다."
      }
    ],
    "en": {
      "summary": "2027 K-PET FAIR Daejeon runs January 29–31, 2027 at Daejeon Convention Center Halls 1–4 (2nd Exhibition Hall)."
    },
    "source": "대전컨벤션센터 공식 행사일정·주최측 공식 홈페이지(k-pet.co.kr), 2026-12-21 확인"
  },
  {
    "no": 16,
    "slug": "exco-wedding-fair-49",
    "name": "49th EXCO 웨딩박람회",
    "nameEn": "49th EXCO Wedding Fair",
    "venueCode": "exco",
    "venue": "엑스코 (EXCO)",
    "venueShort": "엑스코",
    "venueEn": "EXCO",
    "region": "대구 북구",
    "regionEn": "Buk-gu, Daegu",
    "month": 1,
    "monthKo": "1월",
    "category": "웨딩·결혼준비",
    "dates2027": "2027년 1월 30일(토)~31일(일)",
    "datesShort": "1.30~31",
    "datesConfirmed": true,
    "startISO": "2027-01-30",
    "endISO": "2027-01-31",
    "hall": "엑스코 서관 1홀",
    "hours": "11:00~20:00",
    "fee": "온라인 등록 시 무료 · 현장 등록 10,000원 (8세 미만 유아·예비 신랑신부 부모·동반자 1인 무료)",
    "organizer": "㈜웨딩쿨, 다이렉트 웨딩준비, 웨딩북",
    "phone": "1544-7475",
    "homepage": "주최측 공지 확인",
    "address": "대구광역시 북구 엑스코로 10",
    "lat": 35.9068632,
    "lng": 128.6132786,
    "cover": "/expos/img/exco.jpg",
    "imageCredit": "위키미디어 공용 'Daegu EXCO 4.jpg' (퍼블릭 도메인)",
    "qrPng": "/expos/qr/exco-wedding-fair-49.png",
    "qrSvg": "/expos/qr/exco-wedding-fair-49.svg",
    "tagline": "대구·경북 웨딩홀부터 혼수까지 한자리에서",
    "summary": [
      "대구·경북 지역 웨딩홀과 드레스, 스튜디오, 헤어·메이크업, 신혼여행, 혼수용품 업체가 참여하는 웨딩박람회입니다. 49th EXCO 웨딩박람회는 1월 30일(토)~31일(일) 엑스코 서관 1홀에서 열립니다.",
      "엑스코 공식 안내 기준 운영 시간은 11:00~20:00이며, 온라인 등록 시 무료·현장 등록은 10,000원입니다."
    ],
    "highlights": [
      "대구·경북 웨딩홀·드레스·스튜디오",
      "헤어·메이크업·신혼여행·혼수",
      "온라인 등록 시 무료",
      "엑스코 서관 1홀에서 이틀간 진행"
    ],
    "faq": [
      {
        "q": "49th EXCO 웨딩박람회는 언제 열리나요?",
        "a": "2027년 1월 30일(토)~31일(일)까지 엑스코 서관 1홀에서 열립니다. 운영 시간은 11:00~20:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "온라인 등록 시 무료이며, 현장 등록은 10,000원입니다. 8세 미만 유아와 예비 신랑·신부 부모, 동반자 1인도 무료입니다."
      }
    ],
    "en": {
      "summary": "The 49th EXCO Wedding Fair runs January 30–31, 2027 at EXCO West Hall 1."
    },
    "source": "엑스코 공식 행사 상세(code=P_UPJB74781), 2026-12-21 확인"
  },
  {
    "no": 17,
    "slug": "daejeon-mom-baby-fair-2027",
    "name": "2027 대전맘아랑베이비페어",
    "nameEn": "2027 Daejeon Mom & Baby Fair",
    "venueCode": "dcc",
    "venue": "대전컨벤션센터 (DCC)",
    "venueShort": "대전컨벤션센터",
    "venueEn": "Daejeon Convention Center (DCC)",
    "region": "대전 유성",
    "regionEn": "Yuseong, Daejeon",
    "month": 2,
    "monthKo": "2월",
    "category": "임신·출산·육아",
    "dates2027": "2027년 2월 11일(목)~14일(일)",
    "datesShort": "2.11~14",
    "datesConfirmed": true,
    "startISO": "2027-02-11",
    "endISO": "2027-02-14",
    "hall": "대전컨벤션센터 제2전시장 1~4홀",
    "hours": "10:00~18:00",
    "fee": "주최측 공지 확인",
    "organizer": "㈜이앤애드",
    "phone": "1899-4013",
    "homepage": "http://www.djbabyfair.co.kr/",
    "address": "대전광역시 유성구 엑스포로 107",
    "lat": 36.374991,
    "lng": 127.3917771,
    "cover": "/expos/img/dcc.jpg",
    "imageCredit": "위키미디어 공용 '대전컨벤션센터.jpg' (CC BY-SA 4.0, Dr.JamesKwon)",
    "qrPng": "/expos/qr/daejeon-mom-baby-fair-2027.png",
    "qrSvg": "/expos/qr/daejeon-mom-baby-fair-2027.svg",
    "tagline": "대전·충청 예비 부모를 위한 베이비페어",
    "summary": [
      "출산용품, 임산부용품, 영유아 식품, 유모차·카시트 등 안전용품, 유아가구, 완구·도서를 전시하고 임신·출산·육아 정보를 제공하는 베이비페어입니다. 2027 대전맘아랑베이비페어는 2월 11일(목)부터 14일(일)까지 대전컨벤션센터 제2전시장 1~4홀에서 열립니다.",
      "대전컨벤션센터 공식 일정에는 2월 9일~14일로 등록되어 있고, 주최측 공식 홈페이지는 관람 기간을 2월 11일(목)~14일(일)로 안내합니다. 방문 전 주최측 공지로 확정 일정을 확인하세요."
    ],
    "highlights": [
      "출산·임산부·영유아 용품 전시",
      "유모차·카시트·유아가구·완구·도서",
      "임신·출산·육아 정보 제공",
      "대전컨벤션센터 제2전시장 1~4홀"
    ],
    "faq": [
      {
        "q": "2027 대전맘아랑베이비페어는 언제 열리나요?",
        "a": "주최측 공식 홈페이지 기준 2027년 2월 11일(목)~14일(일)입니다. 대전컨벤션센터 공식 일정에는 2월 9일~14일로 등록되어 있습니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "2026-12-21 기준 입장료는 공개되지 않았습니다. 방문 전 주최측 공지를 확인해 주세요."
      }
    ],
    "en": {
      "summary": "2027 Daejeon Mom & Baby Fair runs February 11–14, 2027 (organizer notice; the venue schedule lists Feb 9–14) at Daejeon Convention Center Halls 1–4."
    },
    "source": "대전컨벤션센터 공식 행사일정·주최측 공식 홈페이지(djbabyfair.co.kr), 2026-12-21 확인",
    "note": "대전컨벤션센터 공식 일정은 2027-02-09~14(6일)로 등록, 주최측 공식 홈페이지는 2월 11일(목)~14일(일)로 안내합니다."
  },
  {
    "no": 18,
    "slug": "gwangju-pet-show-2027",
    "name": "2027 광주펫쇼",
    "nameEn": "2027 Gwangju Pet Show",
    "venueCode": "kdj",
    "venue": "김대중컨벤션센터",
    "venueShort": "김대중컨벤션센터",
    "venueEn": "Kimdaejung Convention Center (KDJ)",
    "region": "광주 서구",
    "regionEn": "Seo-gu, Gwangju",
    "month": 2,
    "monthKo": "2월",
    "category": "반려동물·펫",
    "dates2027": "2027년 2월 12일(금)~14일(일)",
    "datesShort": "2.12~14",
    "datesConfirmed": true,
    "startISO": "2027-02-12",
    "endISO": "2027-02-14",
    "hall": "김대중컨벤션센터 (전시홀은 주최측 공지 확인)",
    "hours": "주최측 공지 확인 (2026년 행사 기준 10:00~18:00)",
    "fee": "주최측 공지 확인",
    "organizer": "㈜소만스탠다드",
    "phone": "062-716-6728",
    "homepage": "https://www.gpet.co.kr/",
    "address": "전남광주통합특별시 서구 상무누리로 30",
    "lat": 35.1431981,
    "lng": 126.841324,
    "cover": "/expos/img/kdj.jpg",
    "imageCredit": "위키미디어 공용 '김대중컨벤션센터.jpg' (CC BY-SA 4.0, 이강철)",
    "qrPng": "/expos/qr/gwangju-pet-show-2027.png",
    "qrSvg": "/expos/qr/gwangju-pet-show-2027.svg",
    "tagline": "광주·전남 반려동물 박람회, 광주펫쇼",
    "summary": [
      "광주·전남 지역 반려동물 박람회인 광주펫쇼의 2027년 행사입니다. 공개 일정 기준 2월 12일(금)부터 14일(일)까지 김대중컨벤션센터에서 열립니다.",
      "반려동물 용품·식품·서비스를 한자리에서 만나는 지역 박람회로, 운영 시간과 입장료는 주최측 공지를 확인해야 합니다."
    ],
    "highlights": [
      "반려동물 용품·식품·서비스 전시",
      "광주·전남 지역 반려동물 박람회",
      "김대중컨벤션센터에서 3일간 진행",
      "운영 시간·입장료는 주최측 공지 확인"
    ],
    "faq": [
      {
        "q": "2027 광주펫쇼는 언제 열리나요?",
        "a": "공개 일정 기준 2027년 2월 12일(금)~14일(일)까지 김대중컨벤션센터에서 열립니다."
      },
      {
        "q": "운영 시간과 입장료는 어떻게 되나요?",
        "a": "2026-12-21 기준 주최측 공지를 확인해야 합니다. 2026년 행사 안내 기준 운영 시간은 10:00~18:00입니다."
      }
    ],
    "en": {
      "summary": "2027 Gwangju Pet Show is scheduled for February 12–14, 2027 at Kimdaejung Convention Center (public listing; confirm with the organizer)."
    },
    "source": "한국관광공사 국문 관광정보·한국전시산업진흥회 국내전시 일정·주최측 홈페이지(gpet.co.kr), 2026-12-21 확인"
  },
  {
    "no": 19,
    "slug": "semicon-korea-2027",
    "name": "세미콘 코리아 2027",
    "nameEn": "SEMICON Korea 2027",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 2,
    "monthKo": "2월",
    "category": "반도체·산업",
    "dates2027": "2027년 2월 17일(수)~19일(금)",
    "datesShort": "2.17~19",
    "datesConfirmed": true,
    "startISO": "2027-02-17",
    "endISO": "2027-02-19",
    "hall": "코엑스 Hall A·B·C·D·E, 그랜드볼룸, 플라츠, 아셈볼룸",
    "hours": "2월 17일·18일 09:30~17:00(입장 마감 16:30) · 2월 19일 09:30~16:00(입장 마감 15:30)",
    "fee": "주최측 공지 확인 (업계 전문 전시 · 사전등록 안내 확인)",
    "organizer": "세미코리아 (SEMI Korea)",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.semiconkorea.org/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/semicon-korea-2027.png",
    "qrSvg": "/expos/qr/semicon-korea-2027.svg",
    "tagline": "반도체 재료·장비·부품의 글로벌 교류 무대",
    "summary": [
      "국내외 반도체 재료·장비 업체가 참가하는 전시회로, 최신 반도체 재료·장비·부품과 기술을 선보이고 반도체 기술 심포지엄, 마켓 트렌드 포럼, 구매상담회 등이 함께 열립니다. 세미콘 코리아 2027은 2월 17일(수)~19일(금) 코엑스 전관에서 열립니다.",
      "주최측 공개 기준 550개사·2,600부스 규모입니다. 전시장은 코엑스 Hall A~E와 그랜드볼룸, 플라츠, 아셈볼룸이며, 일부 행사는 인근 웨스틴 서울 파르나스·그랜드 인터컨티넨탈 서울 파르나스에서도 진행됩니다."
    ],
    "highlights": [
      "반도체 재료·장비·부품·Sub-system 전시",
      "550개사·2,600부스 규모(주최측 공개 기준)",
      "반도체 기술 심포지엄·마켓 트렌드 포럼",
      "코엑스 전관 + 인근 호텔 행사장"
    ],
    "faq": [
      {
        "q": "세미콘 코리아 2027은 언제 열리나요?",
        "a": "2027년 2월 17일(수)~19일(금)까지 3일간 코엑스 전관에서 열립니다."
      },
      {
        "q": "관람 시간이 어떻게 되나요?",
        "a": "2월 17일·18일은 09:30~17:00(입장 마감 16:30), 2월 19일은 09:30~16:00(입장 마감 15:30)입니다."
      }
    ],
    "en": {
      "summary": "SEMICON Korea 2027 is the semiconductor materials, equipment and parts exhibition at COEX, February 17–19, 2027."
    },
    "source": "코엑스 공식 전시 상세·주최측 공식 홈페이지(semiconkorea.org), 2026-12-21 확인"
  },
  {
    "no": 20,
    "slug": "daejeon-furniture-show-2027-s1",
    "name": "2027 대전가구쇼 (시즌1)",
    "nameEn": "2027 Daejeon Furniture Show Season 1",
    "venueCode": "dcc",
    "venue": "대전컨벤션센터 (DCC)",
    "venueShort": "대전컨벤션센터",
    "venueEn": "Daejeon Convention Center (DCC)",
    "region": "대전 유성",
    "regionEn": "Yuseong, Daejeon",
    "month": 2,
    "monthKo": "2월",
    "category": "가구·리빙",
    "dates2027": "2027년 2월 17일(수)~21일(일)",
    "datesShort": "2.17~21",
    "datesConfirmed": true,
    "startISO": "2027-02-17",
    "endISO": "2027-02-21",
    "hall": "대전컨벤션센터 제2전시장 1~4홀",
    "hours": "10:00~18:00",
    "fee": "주최측 공지 확인",
    "organizer": "네모전람㈜",
    "phone": "주최측 공지 확인",
    "homepage": "주최측 공지 확인",
    "address": "대전광역시 유성구 엑스포로 107",
    "lat": 36.374991,
    "lng": 127.3917771,
    "cover": "/expos/img/dcc.jpg",
    "imageCredit": "위키미디어 공용 '대전컨벤션센터.jpg' (CC BY-SA 4.0, Dr.JamesKwon)",
    "qrPng": "/expos/qr/daejeon-furniture-show-2027-s1.png",
    "qrSvg": "/expos/qr/daejeon-furniture-show-2027-s1.svg",
    "tagline": "대전·충청권 가구·리빙 시즌1 박람회",
    "summary": [
      "가구와 리빙 트렌드를 만나는 대전가구쇼의 2027년 시즌1 행사입니다. 2월 17일(수)부터 21일(일)까지 5일간 대전컨벤션센터 제2전시장 1~4홀에서 열립니다.",
      "대전컨벤션센터 공식 행사일정 기준 운영 시간은 10:00~18:00이며, 주최는 네모전람㈜입니다. 입장료와 관람 방식은 주최측 공지를 확인하세요."
    ],
    "highlights": [
      "가구·리빙 브랜드 전시",
      "대전컨벤션센터 제2전시장 1~4홀",
      "2월 17일~21일 5일간 진행",
      "입장료는 주최측 공지 확인"
    ],
    "faq": [
      {
        "q": "2027 대전가구쇼(시즌1)는 언제 열리나요?",
        "a": "2027년 2월 17일(수)~21일(일)까지 대전컨벤션센터 제2전시장 1~4홀에서 열립니다. 운영 시간은 10:00~18:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "2026-12-21 기준 입장료는 공개되지 않았습니다. 방문 전 주최측 공지를 확인해 주세요."
      }
    ],
    "en": {
      "summary": "2027 Daejeon Furniture Show Season 1 runs February 17–21, 2027 at Daejeon Convention Center Halls 1–4."
    },
    "source": "대전컨벤션센터 공식 행사일정(id=5050), 2026-12-21 확인"
  },
  {
    "no": 21,
    "slug": "korea-build-week-2027",
    "name": "2027 코리아빌드위크",
    "nameEn": "KOREA BUILD WEEK 2027",
    "venueCode": "kintex",
    "venue": "킨텍스 (KINTEX)",
    "venueShort": "킨텍스",
    "venueEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "month": 2,
    "monthKo": "2월",
    "category": "건축·건설·인테리어",
    "dates2027": "2027년 2월 17일(수)~20일(토)",
    "datesShort": "2.17~20",
    "datesConfirmed": true,
    "startISO": "2027-02-17",
    "endISO": "2027-02-20",
    "hall": "킨텍스 제1전시장 전관(1~5홀)",
    "hours": "10:00~18:00 (입장 마감 17:30)",
    "fee": "20,000원 · 사전등록 시 무료 (2월 16일까지 · 현장 중·고등학생 10,000원)",
    "organizer": "㈜메쎄이상",
    "phone": "02-6121-6400 / 1600-5340",
    "homepage": "https://koreabuild.co.kr/kintex/",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "cover": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "qrPng": "/expos/qr/korea-build-week-2027.png",
    "qrSvg": "/expos/qr/korea-build-week-2027.svg",
    "tagline": "건축·건설·인테리어 산업의 한 해를 여는 대표 전시회",
    "summary": [
      "1986년 경향하우징페어를 시작으로 이어온 건설·건축·인테리어 전문 전시회입니다. 2027 코리아빌드위크는 2월 17일(수)부터 20일(토)까지 4일간 킨텍스 제1전시장 전관(1~5홀)에서 열립니다.",
      "주최측 공개 기준 참가기업 약 900개사·3,000부스 규모이며, 2027년 주제는 '지구와 공존하는 건축(Regenerative Architecture)'입니다. 사전등록하면 무료로 입장할 수 있습니다."
    ],
    "highlights": [
      "참가기업 약 900개사·3,000부스(주최측 공개 기준)",
      "건축·건설·인테리어 전관 전시",
      "2027 주제 '지구와 공존하는 건축'",
      "사전등록 시 무료(2월 16일까지)"
    ],
    "faq": [
      {
        "q": "2027 코리아빌드위크는 언제, 어디서 열리나요?",
        "a": "2027년 2월 17일(수)~20일(토)까지 4일간 킨텍스 제1전시장 전관(1~5홀)에서 열립니다. 운영 시간은 10:00~18:00, 입장 마감은 17:30입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "현장 입장료는 20,000원(중·고등학생 10,000원)이고, 2월 16일까지 사전등록하면 무료입니다."
      }
    ],
    "en": {
      "summary": "KOREA BUILD WEEK 2027 is Korea's construction, architecture and interior exhibition at KINTEX Halls 1–5, February 17–20, 2027."
    },
    "source": "주최측 공식 홈페이지(koreabuild.co.kr), 2026-12-21 확인"
  },
  {
    "no": 22,
    "slug": "trend-beauty-festa-2027",
    "name": "2027 트랜드 뷰티 페스타 (TBF)",
    "nameEn": "TREND BEAUTY FESTA 2027",
    "venueCode": "kintex",
    "venue": "킨텍스 (KINTEX)",
    "venueShort": "킨텍스",
    "venueEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "month": 2,
    "monthKo": "2월",
    "category": "뷰티·화장품",
    "dates2027": "2027년 2월 20일(토)~21일(일)",
    "datesShort": "2.20~21",
    "datesConfirmed": true,
    "startISO": "2027-02-20",
    "endISO": "2027-02-21",
    "hall": "킨텍스 제2전시장 10홀 B",
    "hours": "11:00~17:00 (입장 마감 16:30)",
    "fee": "현장 GENERAL 20,000원 · VIP 49,000원 · 얼리버드·사전예매 별도(1차 얼리버드 9,900원)",
    "organizer": "더 픽스 THE PIXX (주식회사 비비드포텐컴퍼니)",
    "phone": "010-8158-0423",
    "homepage": "https://www.tbf.kr/",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "cover": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "qrPng": "/expos/qr/trend-beauty-festa-2027.png",
    "qrSvg": "/expos/qr/trend-beauty-festa-2027.svg",
    "tagline": "당신의 픽이, 트렌드가 되는 곳",
    "summary": [
      "뷰티 브랜드와 크리에이터, 소비자가 한자리에서 만나는 체험형 뷰티 페스타입니다. 2027 트랜드 뷰티 페스타(TBF)는 2월 20일(토)~21일(일) 양일간 킨텍스 제2전시장 10홀 B에서 열립니다.",
      "크리에이터 시연·토크, 브랜드 뷰티쇼, 체험형 쇼핑, 피부진단·퍼스널 컬러 체험 등이 진행되며, 1차 얼리버드(9,900원)부터 현장 구매(20,000원)까지 기간별 요금이 다릅니다."
    ],
    "highlights": [
      "뷰티 브랜드 체험형 쇼핑·FESTA DEAL",
      "크리에이터 시연·토크, 브랜드 뷰티쇼",
      "피부진단·퍼스널 컬러 체험",
      "1차 얼리버드 9,900원부터(기간별 요금 상이)"
    ],
    "faq": [
      {
        "q": "2027 트랜드 뷰티 페스타는 언제 열리나요?",
        "a": "2027년 2월 20일(토)~21일(일) 양일간 킨텍스 제2전시장 10홀 B에서 열립니다. 운영 시간은 11:00~17:00, 입장 마감은 16:30입니다."
      },
      {
        "q": "입장권 가격은 얼마인가요?",
        "a": "현장 구매 기준 GENERAL 20,000원, VIP 49,000원이며, 기간별 얼리버드·사전예매 요금이 따로 있습니다. 1차 얼리버드는 9,900원입니다."
      }
    ],
    "en": {
      "summary": "TREND BEAUTY FESTA 2027 is a two-day consumer beauty festival at KINTEX Hall 10B (2nd Exhibition Hall), February 20–21, 2027."
    },
    "source": "주최측 공식 홈페이지(tbf.kr), 2026-12-21 확인"
  },
  {
    "no": 23,
    "slug": "seoul-living-design-fair-2027",
    "name": "제32회 서울리빙디자인페어",
    "nameEn": "32nd Seoul Living Design Fair",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 2,
    "monthKo": "2월",
    "category": "리빙·인테리어",
    "dates2027": "2027년 2월 23일(화)~27일(토)",
    "datesShort": "2.23~27",
    "datesConfirmed": true,
    "startISO": "2027-02-23",
    "endISO": "2027-02-27",
    "hall": "코엑스 전관(A·B·C·D홀)",
    "hours": "10:30~18:00",
    "fee": "미정 (주최측 공지 확인)",
    "organizer": "㈜디자인하우스, 코엑스, MBN (주관 행복이 가득한 집)",
    "phone": "주최측 공지 확인",
    "homepage": "https://livingdesignfair.co.kr/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/seoul-living-design-fair-2027.png",
    "qrSvg": "/expos/qr/seoul-living-design-fair-2027.svg",
    "tagline": "대한민국 대표 리빙 브랜드 마케팅 페어",
    "summary": [
      "가구·가전·인테리어·텍스타일·홈데코·건축·욕실·키친&다이닝·공예·식품·키즈까지 리빙 전 분야를 다루는 대한민국 대표 리빙 브랜드 마케팅 페어입니다. 제32회 서울리빙디자인페어는 2월 23일(화)부터 27일(토)까지 코엑스 전관(A·B·C·D홀)에서 열립니다.",
      "코엑스 공식 전시 안내 기준 운영 시간은 10:30~18:00이며, 2026-12-21 기준 입장료는 미정으로 주최측 공지를 확인해야 합니다."
    ],
    "highlights": [
      "가구·가전·인테리어·텍스타일",
      "홈데코·건축·욕실·키친&다이닝·공예",
      "코엑스 전관(A·B·C·D홀) 사용",
      "입장료는 주최측 공지 확인"
    ],
    "faq": [
      {
        "q": "제32회 서울리빙디자인페어는 언제 열리나요?",
        "a": "2027년 2월 23일(화)~27일(토)까지 코엑스 전관(A·B·C·D홀)에서 열립니다. 운영 시간은 10:30~18:00입니다."
      },
      {
        "q": "입장료가 정해졌나요?",
        "a": "2026-12-21 기준 입장료는 미정입니다. 방문 전 주최측 공식 안내를 확인해 주세요."
      }
    ],
    "en": {
      "summary": "The 32nd Seoul Living Design Fair runs February 23–27, 2027 across COEX Halls A–D, showcasing furniture, home decor and interior brands."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 24,
    "slug": "dsk-2027",
    "name": "DSK 2027 (드론쇼 코리아)",
    "nameEn": "DSK 2027 (Drone Show Korea)",
    "venueCode": "bexco",
    "venue": "벡스코 (BEXCO)",
    "venueShort": "벡스코",
    "venueEn": "BEXCO",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "month": 2,
    "monthKo": "2월",
    "category": "드론·항공우주·미래모빌리티",
    "dates2027": "2027년 2월 24일(수)~26일(금)",
    "datesShort": "2.24~26",
    "datesConfirmed": true,
    "startISO": "2027-02-24",
    "endISO": "2027-02-26",
    "hall": "벡스코 제1전시장 1·2·3홀 및 컨벤션홀",
    "hours": "10:00~17:00",
    "fee": "주최측 공지 확인",
    "organizer": "산업통상부, 국토교통부, 대한민국 국방부, 우주항공청, 부산광역시 (주관 ㈜벡스코, 사단법인 한국무인기시스템협회)",
    "phone": "051-740-7409",
    "homepage": "https://www.droneshowkorea.com/",
    "address": "부산광역시 해운대구 APEC로 55",
    "lat": 35.1715714,
    "lng": 129.1360969,
    "cover": "/expos/img/bexco.jpg",
    "imageCredit": "위키미디어 공용 'BEXCO in Busan, South Korea (iau2207a).jpg' (CC BY 4.0, BEXCO)",
    "qrPng": "/expos/qr/dsk-2027.png",
    "qrSvg": "/expos/qr/dsk-2027.svg",
    "tagline": "드론·항공우주·미래 모빌리티의 글로벌 허브",
    "summary": [
      "무인기부터 항공우주, 국방, 안전, 공간정보까지 첨단 기술을 한자리에서 보여주는 드론·미래 모빌리티 전시회입니다. DSK 2027은 2월 24일(수)부터 26일(금)까지 벡스코 제1전시장 1·2·3홀과 컨벤션홀에서 열립니다.",
      "벡스코 공식 일정 기준 운영 시간은 10:00~17:00이며, 주최는 산업통상부·국토교통부·대한민국 국방부·우주항공청·부산광역시, 주관은 ㈜벡스코와 사단법인 한국무인기시스템협회입니다."
    ],
    "highlights": [
      "드론·UAM·항공우주·국방·보안 기술",
      "디지털·배송·우주 분야 전시",
      "벡스코 제1전시장 1·2·3홀 + 컨벤션홀",
      "입장료·관람객 등록은 주최측 공지 확인"
    ],
    "faq": [
      {
        "q": "DSK 2027은 언제, 어디서 열리나요?",
        "a": "2027년 2월 24일(수)~26일(금)까지 3일간 벡스코 제1전시장 1·2·3홀과 컨벤션홀에서 열립니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "입장료와 사전등록 방식은 2026-12-21 기준 주최측 공지를 확인해야 합니다."
      }
    ],
    "en": {
      "summary": "DSK 2027 (Drone Show Korea) runs February 24–26, 2027 at BEXCO Exhibition Halls 1–3 and Convention Hall."
    },
    "source": "벡스코 공식 행사 상세(event_seq=16954)·주최측 공식 홈페이지(droneshowkorea.com), 2026-12-21 확인"
  },
  {
    "no": 25,
    "slug": "momnbaby-expo-2027",
    "name": "제56회 맘앤베이비엑스포",
    "nameEn": "56th Mom & Baby Expo",
    "venueCode": "kintex",
    "venue": "킨텍스 (KINTEX)",
    "venueShort": "킨텍스",
    "venueEn": "KINTEX",
    "region": "경기 고양",
    "regionEn": "Goyang, Gyeonggi",
    "month": 2,
    "monthKo": "2월",
    "category": "임신·출산·육아",
    "dates2027": "2027년 2월 25일(목)~28일(일)",
    "datesShort": "2.25~28",
    "datesConfirmed": true,
    "startISO": "2027-02-25",
    "endISO": "2027-02-28",
    "hall": "킨텍스 (전시홀은 주최측 공지 확인)",
    "hours": "10:00~18:00 (입장 마감 17:30)",
    "fee": "사전등록자·초청장 소지자·만 15세 미만·65세 이상·장애인·국가유공자 무료 (일반 현장 입장료는 주최측 공지 확인)",
    "organizer": "㈜유아림",
    "phone": "02-2236-2771",
    "homepage": "https://www.momnbabyexpo.co.kr/",
    "address": "경기도 고양시 일산서구 킨텍스로 217-60",
    "lat": 37.6652142,
    "lng": 126.7483258,
    "cover": "/expos/img/kintex.jpg",
    "imageCredit": "위키미디어 공용 '킨텍스.jpg' (CC BY-SA 4.0)",
    "qrPng": "/expos/qr/momnbaby-expo-2027.png",
    "qrSvg": "/expos/qr/momnbaby-expo-2027.svg",
    "tagline": "임신부터 육아까지 한자리에서 비교하는 베이비 엑스포",
    "summary": [
      "임신·출산·육아 관련 제품과 서비스를 비교하고 체험하는 베이비 엑스포입니다. 제56회 맘앤베이비엑스포는 2027년 2월 25일(목)부터 28일(일)까지 4일간 킨텍스에서 열립니다.",
      "주최측 공개 기준 250개사·1,000부스 규모이며, 사전등록자와 초청장 소지자, 만 15세 미만, 65세 이상, 장애인, 국가유공자는 무료로 입장할 수 있습니다."
    ],
    "highlights": [
      "250개사·1,000부스 규모(주최측 공개 기준)",
      "임신·출산·육아용품 비교·체험",
      "사전등록자 무료 입장",
      "산업통상자원부 국제전시회 인증"
    ],
    "faq": [
      {
        "q": "제56회 맘앤베이비엑스포는 언제 열리나요?",
        "a": "2027년 2월 25일(목)~28일(일)까지 4일간 킨텍스에서 열립니다. 운영 시간은 10:00~18:00, 입장 마감은 17:30입니다."
      },
      {
        "q": "무료 입장 대상은 누구인가요?",
        "a": "사전등록자, 초청장 소지자, 만 15세 미만, 65세 이상, 장애인, 국가유공자가 무료입니다. 일반 현장 입장료는 주최측 공지를 확인하세요."
      }
    ],
    "en": {
      "summary": "The 56th Mom & Baby Expo is a pregnancy, childbirth and parenting exhibition at KINTEX, February 25–28, 2027."
    },
    "source": "주최측 공식 홈페이지(momnbabyexpo.co.kr), 2026-12-21 확인"
  },
  {
    "no": 26,
    "slug": "gocaf-daegu-2027",
    "name": "2027 대구 고카프 (국제아웃도어캠핑&레포츠페스티벌)",
    "nameEn": "GOCAF 2027 Daegu (Outdoor Camping & Leisure Festival)",
    "venueCode": "exco",
    "venue": "엑스코 (EXCO)",
    "venueShort": "엑스코",
    "venueEn": "EXCO",
    "region": "대구 북구",
    "regionEn": "Buk-gu, Daegu",
    "month": 3,
    "monthKo": "3월",
    "category": "캠핑·아웃도어",
    "dates2027": "2027년 3월 5일(금)~7일(일)",
    "datesShort": "3.5~7",
    "datesConfirmed": true,
    "startISO": "2027-03-05",
    "endISO": "2027-03-07",
    "hall": "엑스코 4·5홀",
    "hours": "10:00~18:00 (입장 마감 17:30)",
    "fee": "일반 10,000원 · 입장할인 예약(~3/4) 9,000원 · 선결제(~3/4) 7,000원 (초등학생까지 무료)",
    "organizer": "㈜메쎄이상",
    "phone": "02-6121-6388",
    "homepage": "https://www.caf.co.kr/",
    "address": "대구광역시 북구 엑스코로 10",
    "lat": 35.9068632,
    "lng": 128.6132786,
    "cover": "/expos/img/exco.jpg",
    "imageCredit": "위키미디어 공용 'Daegu EXCO 4.jpg' (퍼블릭 도메인)",
    "qrPng": "/expos/qr/gocaf-daegu-2027.png",
    "qrSvg": "/expos/qr/gocaf-daegu-2027.svg",
    "tagline": "캠핑·아웃도어·레포츠 브랜드를 한자리에서",
    "summary": [
      "캠핑과 아웃도어, 레포츠 장비·브랜드를 한자리에서 만나는 국제아웃도어캠핑&레포츠페스티벌(고카프)의 2027년 대구 행사입니다. 3월 5일(금)부터 7일(일)까지 엑스코 4·5홀에서 열립니다.",
      "주최측 안내 기준 운영 시간은 10:00~18:00(입장 마감 17:30)이며, 사전 예약·선결제 시 할인된 요금으로 입장할 수 있습니다."
    ],
    "highlights": [
      "캠핑·아웃도어·레포츠 브랜드 전시",
      "엑스코 4·5홀에서 3일간 진행",
      "사전 예약·선결제 할인",
      "초등학생까지 무료 입장"
    ],
    "faq": [
      {
        "q": "2027 대구 고카프는 언제 열리나요?",
        "a": "2027년 3월 5일(금)~7일(일)까지 엑스코 4·5홀에서 열립니다. 운영 시간은 10:00~18:00, 입장 마감은 17:30입니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "일반 10,000원이며, 3월 4일까지 입장할인 예약 시 9,000원·선결제 시 7,000원입니다. 초등학생까지는 무료입니다."
      }
    ],
    "en": {
      "summary": "GOCAF 2027 Daegu, the outdoor camping and leisure festival, runs March 5–7, 2027 at EXCO Halls 4–5."
    },
    "source": "주최측 공식 홈페이지(caf.co.kr), 2026-12-21 확인"
  },
  {
    "no": 27,
    "slug": "interbattery-2027",
    "name": "인터배터리 2027",
    "nameEn": "INTERBATTERY 2027",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 3,
    "monthKo": "3월",
    "category": "배터리·에너지",
    "dates2027": "2027년 3월 10일(수)~12일(금)",
    "datesShort": "3.10~12",
    "datesConfirmed": true,
    "startISO": "2027-03-10",
    "endISO": "2027-03-12",
    "hall": "코엑스 전관",
    "hours": "10:00~17:00",
    "fee": "1일권 20,000원 · 3일권 40,000원",
    "organizer": "산업통상부 (주관 한국배터리산업협회, 코엑스, KOTRA)",
    "phone": "주최측 공지 확인",
    "homepage": "https://interbattery.or.kr/",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/interbattery-2027.png",
    "qrSvg": "/expos/qr/interbattery-2027.svg",
    "tagline": "국내 최대 배터리 산업 전문 전시회",
    "summary": [
      "배터리 셀·소재·부품, 제조·장비부터 ESS, 데이터센터, 로보틱스 등 차세대 배터리 기술과 제품을 한자리에서 만나는 국내 최대 배터리 산업 전문 전시회입니다. 인터배터리 2027은 3월 10일(수)~12일(금) 코엑스 전관에서 열립니다.",
      "코엑스 공식 전시 안내 기준 운영 시간은 10:00~17:00이며, 입장료는 1일권 20,000원·3일권 40,000원입니다."
    ],
    "highlights": [
      "배터리 셀·소재·부품·제조장비",
      "ESS·데이터센터·로보틱스",
      "1일권 20,000원·3일권 40,000원",
      "코엑스 전관에서 3일간 진행"
    ],
    "faq": [
      {
        "q": "인터배터리 2027은 언제 열리나요?",
        "a": "2027년 3월 10일(수)~12일(금)까지 코엑스 전관에서 열립니다. 운영 시간은 10:00~17:00입니다."
      },
      {
        "q": "입장권은 얼마인가요?",
        "a": "1일권 20,000원, 3일권 40,000원입니다."
      }
    ],
    "en": {
      "summary": "INTERBATTERY 2027 is Korea's largest battery industry exhibition at COEX, March 10–12, 2027."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 28,
    "slug": "bama-2027",
    "name": "2027 BAMA 제16회 부산국제화랑아트페어",
    "nameEn": "2027 BAMA Busan International Art Fair",
    "venueCode": "bexco",
    "venue": "벡스코 (BEXCO)",
    "venueShort": "벡스코",
    "venueEn": "BEXCO",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "month": 3,
    "monthKo": "3월",
    "category": "아트·문화",
    "dates2027": "2027년 3월 11일(목)~14일(일)",
    "datesShort": "3.11~14",
    "datesConfirmed": true,
    "startISO": "2027-03-11",
    "endISO": "2027-03-14",
    "hall": "벡스코 제1전시장 1·2A홀",
    "hours": "주최측 공지 확인",
    "fee": "주최측 공지 확인",
    "organizer": "(사)부산화랑협회",
    "phone": "주최측 공지 확인",
    "homepage": "주최측 공지 확인",
    "address": "부산광역시 해운대구 APEC로 55",
    "lat": 35.1715714,
    "lng": 129.1360969,
    "cover": "/expos/img/bexco.jpg",
    "imageCredit": "위키미디어 공용 'BEXCO in Busan, South Korea (iau2207a).jpg' (CC BY 4.0, BEXCO)",
    "qrPng": "/expos/qr/bama-2027.png",
    "qrSvg": "/expos/qr/bama-2027.svg",
    "tagline": "부산국제화랑아트페어, 16회를 맞은 미술 시장의 장",
    "summary": [
      "부산 지역 화랑들이 참여하는 부산국제화랑아트페어(BAMA)의 제16회 행사입니다. 2027년 3월 11일(목)부터 14일(일)까지 벡스코 제1전시장 1·2A홀에서 열립니다.",
      "벡스코 공식 일정에는 주최·주관이 (사)부산화랑협회로 등록되어 있으며, 관람 시간과 입장료는 2026-12-21 기준 주최측 공지를 확인해야 합니다."
    ],
    "highlights": [
      "부산 화랑 중심의 국제 아트페어",
      "벡스코 제1전시장 1·2A홀",
      "3월 11일~14일 4일간 진행",
      "관람 시간·입장료는 주최측 공지 확인"
    ],
    "faq": [
      {
        "q": "2027 BAMA 부산국제화랑아트페어는 언제 열리나요?",
        "a": "2027년 3월 11일(목)~14일(일)까지 벡스코 제1전시장 1·2A홀에서 열립니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "입장료와 관람 시간은 2026-12-21 기준 주최측 공지를 확인해 주세요."
      }
    ],
    "en": {
      "summary": "BAMA 2027, the 16th Busan International Art Fair, runs March 11–14, 2027 at BEXCO Exhibition Hall 1–2A."
    },
    "source": "벡스코 공식 행사 상세(event_seq=17008), 2026-12-21 확인"
  },
  {
    "no": 29,
    "slug": "kimes-2027",
    "name": "KIMES 2027 (제42회 국제 의료기기 및 병원설비 전시회)",
    "nameEn": "KIMES 2027",
    "venueCode": "coex",
    "venue": "코엑스 (COEX)",
    "venueShort": "코엑스",
    "venueEn": "COEX",
    "region": "서울 강남",
    "regionEn": "Gangnam, Seoul",
    "month": 3,
    "monthKo": "3월",
    "category": "의료기기·병원설비",
    "dates2027": "2027년 3월 18일(목)~21일(일)",
    "datesShort": "3.18~21",
    "datesConfirmed": true,
    "startISO": "2027-03-18",
    "endISO": "2027-03-21",
    "hall": "코엑스 전관",
    "hours": "10:00~17:00",
    "fee": "현장 30,000원 · 사전등록 20,000원(2월 20일~3월 17일) · 2월 19일 이전 사전등록자·초청장 소지자 무료",
    "organizer": "한국이앤엑스, 한국의료기기협동조합, 한국의료기기산업협회",
    "phone": "주최측 공지 확인",
    "homepage": "https://kimes.kr/ko",
    "address": "서울특별시 강남구 영동대로 513",
    "lat": 37.5118733,
    "lng": 127.0591105,
    "cover": "/expos/img/coex.jpg",
    "imageCredit": "위키미디어 공용 'Seoul coex fall 2014 02.JPG' (CC BY-SA 3.0, Piotrus)",
    "qrPng": "/expos/qr/kimes-2027.png",
    "qrSvg": "/expos/qr/kimes-2027.svg",
    "tagline": "한국 최대 의료기기·병원설비 전문 전시회",
    "summary": [
      "1980년 첫 회를 시작으로 한국 의료산업과 함께 성장한 의료기기·병원설비 전문 전시회입니다. KIMES 2027은 3월 18일(목)부터 21일(일)까지 코엑스 전관에서 열립니다.",
      "의료 영상·진단, 수술기기, 병원설비, 피부미용·뷰티케어, 재활, 의료 IT 등이 전시됩니다. 2월 19일 이전 사전등록자와 초청장 소지자는 무료, 2월 20일~3월 17일 사전등록자는 20,000원, 현장 구매는 30,000원입니다."
    ],
    "highlights": [
      "의료 영상·진단·수술기기·병원설비",
      "피부미용·뷰티케어, 재활, 의료 IT",
      "2월 19일 이전 사전등록 시 무료",
      "코엑스 전관에서 4일간 진행"
    ],
    "faq": [
      {
        "q": "KIMES 2027은 언제 열리나요?",
        "a": "2027년 3월 18일(목)~21일(일)까지 코엑스 전관에서 열립니다. 운영 시간은 10:00~17:00입니다."
      },
      {
        "q": "입장료는 얼마인가요?",
        "a": "현장 구매는 30,000원, 2월 20일~3월 17일 사전등록은 20,000원이며, 2월 19일 이전 사전등록자와 초청장 소지자는 무료입니다."
      }
    ],
    "en": {
      "summary": "KIMES 2027 is Korea's largest medical device and hospital equipment exhibition at COEX, March 18–21, 2027."
    },
    "source": "코엑스 공식 전시 상세, 2026-12-21 확인"
  },
  {
    "no": 30,
    "slug": "jeil-startup-expo-daejeon-2027",
    "name": "제15회 제일창업박람회 IN 대전",
    "nameEn": "15th Jeil Startup Expo in Daejeon",
    "venueCode": "dcc",
    "venue": "대전컨벤션센터 (DCC)",
    "venueShort": "대전컨벤션센터",
    "venueEn": "Daejeon Convention Center (DCC)",
    "region": "대전 유성",
    "regionEn": "Yuseong, Daejeon",
    "month": 3,
    "monthKo": "3월",
    "category": "창업·프랜차이즈",
    "dates2027": "2027년 3월 18일(목)~20일(토)",
    "datesShort": "3.18~20",
    "datesConfirmed": true,
    "startISO": "2027-03-18",
    "endISO": "2027-03-20",
    "hall": "대전컨벤션센터 제2전시장 3홀",
    "hours": "10:00~17:00",
    "fee": "주최측 공지 확인",
    "organizer": "제일좋은전람",
    "phone": "주최측 공지 확인",
    "homepage": "https://www.yesexpo.co.kr/",
    "address": "대전광역시 유성구 엑스포로 107",
    "lat": 36.374991,
    "lng": 127.3917771,
    "cover": "/expos/img/dcc.jpg",
    "imageCredit": "위키미디어 공용 '대전컨벤션센터.jpg' (CC BY-SA 4.0, Dr.JamesKwon)",
    "qrPng": "/expos/qr/jeil-startup-expo-daejeon-2027.png",
    "qrSvg": "/expos/qr/jeil-startup-expo-daejeon-2027.svg",
    "tagline": "대전·충청권 창업·프랜차이즈 박람회",
    "summary": [
      "창업 아이템과 프랜차이즈, 창업 지원 정보를 한자리에서 만나는 제일창업박람회의 대전 행사입니다. 제15회 제일창업박람회 IN 대전은 3월 18일(목)부터 20일(토)까지 대전컨벤션센터 제2전시장 3홀에서 열립니다.",
      "대전컨벤션센터 공식 일정 기준 운영 시간은 10:00~17:00이며, 주최는 제일좋은전람입니다. 관람 등록과 입장료는 주최측 공지를 확인하세요."
    ],
    "highlights": [
      "창업 아이템·프랜차이즈 브랜드",
      "창업 지원·상담 프로그램",
      "대전컨벤션센터 제2전시장 3홀",
      "3월 18일~20일 3일간 진행"
    ],
    "faq": [
      {
        "q": "제15회 제일창업박람회 IN 대전은 언제 열리나요?",
        "a": "2027년 3월 18일(목)~20일(토)까지 대전컨벤션센터 제2전시장 3홀에서 열립니다. 운영 시간은 10:00~17:00입니다."
      },
      {
        "q": "입장료가 있나요?",
        "a": "2026-12-21 기준 입장료는 공개되지 않았습니다. 방문 전 주최측 공지를 확인해 주세요."
      }
    ],
    "en": {
      "summary": "The 15th Jeil Startup Expo in Daejeon runs March 18–20, 2027 at Daejeon Convention Center Hall 3 (2nd Exhibition Hall)."
    },
    "source": "대전컨벤션센터 공식 행사일정·주최측 공지, 2026-12-21 확인"
  }
]

export const expoVenueList: readonly ExpoVenue[] = [
  expoVenues.kintex,
  expoVenues.coex,
  expoVenues.bexco,
  expoVenues.exco,
  expoVenues.kdj,
  expoVenues.dcc,
];

export const expoMonths: readonly { code: ExpoMonth; ko: string }[] = [
  { code: 1, ko: "1월" },
  { code: 2, ko: "2월" },
  { code: 3, ko: "3월" },
];

export function expoBySlug(slug: string): ExpoGuide | undefined {
  return expoGuides.find((expo) => expo.slug === slug);
}

/** 한국어 가이드 경로 (예: /expos/hotel-fair-2027/) */
export function expoPath(slug: string): string {
  return `/expos/${slug}/`;
}

/** 영어 기본 틀 경로 (예: /en/expos/hotel-fair-2027/) */
export function expoPathEn(slug: string): string {
  return `/en/expos/${slug}/`;
}

export function expoPathFor(locale: "ko" | "en", slug: string): string {
  return locale === "ko" ? expoPath(slug) : expoPathEn(slug);
}
