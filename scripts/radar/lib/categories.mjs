/**
 * 레이더 수집 분류표.
 *
 * `qid` 는 위키데이터 클래스이고, `key` 는 TourAPI/KOPIS/고캠핑처럼 다른 출처가 같은 분류로
 * 들어올 때 쓰는 이름이다. 화면의 테마 목록 순서도 이 배열 순서를 따른다.
 */
export const categories = [
  { code: "festival", ko: "축제·행사", noun: "축제", qid: "Q132241" },
  { code: "mountain", ko: "산·등산", noun: "산", qid: "Q8502" },
  { code: "temple", ko: "사찰", noun: "사찰", qid: "Q44539" },
  { code: "beach", ko: "해수욕장", noun: "해수욕장", qid: "Q40080" },
  { code: "museum", ko: "박물관·미술관", noun: "박물관", qid: "Q33506" },
  { code: "attraction", ko: "관광지", noun: "관광지", qid: "Q570116" },
  { code: "lake", ko: "호수", noun: "호수", qid: "Q23397" },
  { code: "waterfall", ko: "폭포", noun: "폭포", qid: "Q34038" },
  { code: "park", ko: "국립공원", noun: "국립공원", qid: "Q46169" },
  { code: "camp", ko: "캠핑장", noun: "캠핑장", qid: null },
  { code: "performance", ko: "공연", noun: "공연", qid: null },
];

export const categoryByCode = new Map(categories.map((c) => [c.code, c]));

/** 화면에 노출하는 데이터 출처. 키가 없으면 `keyed: true` 인 출처가 '키 대기' 로 표시된다. */
export const sources = [
  {
    id: "wikidata",
    name: "위키데이터",
    operator: "Wikimedia Foundation",
    license: "CC0",
    keyed: false,
    keyEnv: null,
    note: "공개 지식베이스. 이름·좌표·해발·지역 같은 사실 항목만 받습니다.",
    url: "https://www.wikidata.org/",
  },
  {
    id: "tourapi",
    name: "한국관광공사 TourAPI",
    operator: "한국관광공사",
    license: "공공데이터포털 이용약관(출처 표시)",
    keyed: true,
    keyEnv: "TOURAPI_SERVICE_KEY",
    note: "전국 관광지·축제·숙박·음식점 26만 건. 인증키를 넣으면 매일 자동 수집합니다.",
    url: "https://www.data.go.kr/data/15101578/openapi.do",
  },
  {
    id: "gocamping",
    name: "고캠핑 캠핑장 정보",
    operator: "한국관광공사",
    license: "공공데이터포털 이용약관(출처 표시)",
    keyed: true,
    keyEnv: "GOCAMPING_SERVICE_KEY",
    note: "전국 캠핑장 목록·시설·좌표. 인증키를 넣으면 매일 자동 수집합니다.",
    url: "https://www.data.go.kr/data/15101933/openapi.do",
  },
  {
    id: "kopis",
    name: "KOPIS 공연예술통합전산망",
    operator: "예술경영지원센터",
    license: "공공데이터포털 이용약관(출처 표시)",
    keyed: true,
    keyEnv: "KOPIS_SERVICE_KEY",
    note: "전국 공연(연극·뮤지컬·클래식·대중음악) 목록·공연장·기간. 인증키를 넣으면 매일 자동 수집합니다.",
    url: "https://www.kopis.or.kr/por/cs/openapi/openApiList.do",
  },
];

export const sourceById = new Map(sources.map((s) => [s.id, s]));
