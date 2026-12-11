/**
 * 여행 DB 레이더 — 시도(17) 정의.
 *
 * 위키데이터의 `P131`(상위 행정 구역) 사슬을 이 QID 목록과 맞춰 지역을 확정한다.
 * 이름·짧은이름은 화면 표기용이고, slug 는 URL 용이다.
 */
export const provinces = [
  { code: "seoul", qid: "Q8684", ko: "서울특별시", short: "서울", en: "Seoul", slug: "seoul" },
  { code: "busan", qid: "Q16520", ko: "부산광역시", short: "부산", en: "Busan", slug: "busan" },
  { code: "daegu", qid: "Q20927", ko: "대구광역시", short: "대구", en: "Daegu", slug: "daegu" },
  { code: "incheon", qid: "Q20934", ko: "인천광역시", short: "인천", en: "Incheon", slug: "incheon" },
  { code: "gwangju", qid: "Q41283", ko: "광주광역시", short: "광주", en: "Gwangju", slug: "gwangju" },
  { code: "daejeon", qid: "Q20921", ko: "대전광역시", short: "대전", en: "Daejeon", slug: "daejeon" },
  { code: "ulsan", qid: "Q41278", ko: "울산광역시", short: "울산", en: "Ulsan", slug: "ulsan" },
  { code: "sejong", qid: "Q20929", ko: "세종특별자치시", short: "세종", en: "Sejong", slug: "sejong" },
  { code: "gyeonggi", qid: "Q20937", ko: "경기도", short: "경기", en: "Gyeonggi", slug: "gyeonggi" },
  { code: "gangwon", qid: "Q41071", ko: "강원특별자치도", short: "강원", en: "Gangwon", slug: "gangwon" },
  { code: "chungbuk", qid: "Q41066", ko: "충청북도", short: "충북", en: "Chungbuk", slug: "chungbuk" },
  { code: "chungnam", qid: "Q41070", ko: "충청남도", short: "충남", en: "Chungnam", slug: "chungnam" },
  { code: "jeonbuk", qid: "Q41157", ko: "전북특별자치도", short: "전북", en: "Jeonbuk", slug: "jeonbuk" },
  { code: "jeonnam", qid: "Q41161", ko: "전라남도", short: "전남", en: "Jeonnam", slug: "jeonnam" },
  { code: "gyeongbuk", qid: "Q41154", ko: "경상북도", short: "경북", en: "Gyeongbuk", slug: "gyeongbuk" },
  { code: "gyeongnam", qid: "Q41151", ko: "경상남도", short: "경남", en: "Gyeongnam", slug: "gyeongnam" },
  { code: "jeju", qid: "Q41164", ko: "제주특별자치도", short: "제주", en: "Jeju", slug: "jeju" },
];

export const provinceByQid = new Map(provinces.map((p) => [p.qid, p]));
export const provinceByCode = new Map(provinces.map((p) => [p.code, p]));

/**
 * 지역 글에서 쓰는 한 줄 소개. 사실만 적는다(인구·면적 같은 변동 수치는 넣지 않는다).
 */
export const provinceIntro = {
  seoul: "한강을 사이에 두고 궁궐과 시장, 산이 겹치는 수도권 여행의 출발점입니다.",
  busan: "바다와 산이 붙어 있어 해수욕장과 등산을 같은 날에 할 수 있는 도시입니다.",
  daegu: "분지 지형이라 여름이 무덥고, 팔공산과 앞산이 도시를 감싸고 있습니다.",
  incheon: "인천공항과 항구, 서해 섬(강화·옹진)이 한 생활권에 묶여 있습니다.",
  gwangju: "무등산을 도심 가까이 두고, 음식과 예술 공연이 촘촘한 도시입니다.",
  daejeon: "대전천과 갑천이 만나는 곳에 자리해, 주변 산과 계곡으로 나가기 쉽습니다.",
  ulsan: "태화강과 동해안이 만나는 산업도시로, 강 건너편에 대나무숲이 있습니다.",
  sejong: "2012년부터 행정 중심지로 조성된 도시로, 주변에 호수와 산책로가 많습니다.",
  gyeonggi: "서울을 둘러싼 넓은 도(道)로, 북쪽 산악과 서해·남한강 쪽 물길로 나뉩니다.",
  gangwon: "태백산맥과 동해안이 만나는 곳으로, 여름 계곡과 겨울 설경이 모두 있습니다.",
  chungbuk: "속리산·소백산과 충주호가 있는 내륙 도(道)입니다.",
  chungnam: "서해안 갯벌과 계룡산·태안 해안이 함께 있는 도(道)입니다.",
  jeonbuk: "모악산과 변산반도, 서해 섬이 이어지는 도(道)입니다.",
  jeonnam: "다도해 섬과 지리산 자락을 함께 가진, 해안선이 가장 긴 권역입니다.",
  gyeongbuk: "소백산맥과 동해안을 함께 끼고 있어 산과 바다가 모두 가깝습니다.",
  gyeongnam: "남해안과 지리산 서부 자락이 만나는 권역입니다.",
  jeju: "한라산을 중심으로 한 화산섬으로, 해안과 오름의 높낮이가 촘촘합니다.",
};
