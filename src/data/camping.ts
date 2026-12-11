import type { Localized } from "@/i18n";

export type Campsite = {
  id: string;
  name: Localized;
  region: Localized;
  type: Localized;
  facilities: Localized;
  note: Localized;
  url: string;
};

export type Trail = {
  id: string;
  name: Localized;
  region: Localized;
  course: Localized;
  note: Localized;
  url: string;
};

/**
 * 국내 캠핑장·등산로. 시설과 운영 여부는 해마다 바뀌므로 단정하지 않고
 * 고캠핑·산림청·국립공원공단에서 확인하라고 안내한다.
 */
export const campsites: readonly Campsite[] = [
  {
    id: "jaraseom",
    name: { ko: "자라섬 오토캠핑장", en: "Jaraseom Auto Camping Site" },
    region: { ko: "경기 가평", en: "Gapyeong, Gyeonggi" },
    type: { ko: "오토캠핑 · 섬", en: "Auto camping on a river island" },
    facilities: { ko: "전기·샤워·화장실·자전거길", en: "Power, showers, toilets, bike path" },
    note: { ko: "북한강 섬 전체가 캠핑장입니다. 여름 성수기와 가을 주말은 예약이 빨리 찹니다.", en: "The whole island is a campsite; summer and autumn weekends fill fast." },
    url: "https://www.gocamping.or.kr/",
  },
  {
    id: "nanji",
    name: { ko: "난지 캠핑장", en: "Nanji Camping Site" },
    region: { ko: "서울 마포", en: "Mapo, Seoul" },
    type: { ko: "도심 캠핑 · 한강", en: "City camping on the Han" },
    facilities: { ko: "전기·샤워·매점·자전거 대여", en: "Power, showers, shop, bike rental" },
    note: { ko: "차 없이 지하철로 갈 수 있는 몇 안 되는 캠핑장입니다. 텐트 없는 구역도 있습니다.", en: "One of the few sites reachable by subway; there is a no-tent zone too." },
    url: "https://www.gocamping.or.kr/",
  },
  {
    id: "jungmisan",
    name: { ko: "중미산 자연휴양림", en: "Jungmisan Recreational Forest" },
    region: { ko: "경기 양평", en: "Yangpyeong, Gyeonggi" },
    type: { ko: "휴양림 · 숲", en: "Recreational forest" },
    facilities: { ko: "숙소·야영장·산책로·주차", en: "Cabins, camping area, trails, parking" },
    note: { ko: "숲 숙소는 추첨·선착순이 섞여 있습니다. 산림청 예약 사이트 일정을 확인하세요.", en: "Cabins use a mix of lottery and first-come; check the forest service booking calendar." },
    url: "https://www.foresttrip.go.kr/",
  },
  {
    id: "bangtaesan",
    name: { ko: "방태산 자연휴양림", en: "Bangtaesan Recreational Forest" },
    region: { ko: "강원 인제", en: "Inje, Gangwon" },
    type: { ko: "휴양림 · 계곡", en: "Recreational forest by a valley" },
    facilities: { ko: "숙소·야영장·계곡·등산로", en: "Cabins, camping, valley, trails" },
    note: { ko: "여름 계곡 물이 차갑고 맑습니다. 겨울에는 진입로 결빙을 확인하세요.", en: "The valley runs cold and clear in summer; check for ice on access roads in winter." },
    url: "https://www.foresttrip.go.kr/",
  },
  {
    id: "seonyudo",
    name: { ko: "선유도 캠핑장", en: "Seonyudo Camping Site" },
    region: { ko: "전북 군산", en: "Gunsan, Jeonbuk" },
    type: { ko: "해변 · 오토캠핑", en: "Beach auto camping" },
    facilities: { ko: "전기·샤워·화장실·바다", en: "Power, showers, toilets, sea" },
    note: { ko: "고군산군도로 이어지는 다리를 건너갑니다. 조수 시간에 따라 갯벌 풍경이 달라집니다.", en: "Cross the bridge into the Gogunsan islands; the tidal flats change with the tide." },
    url: "https://www.gocamping.or.kr/",
  },
  {
    id: "songjiho",
    name: { ko: "송지호 오토캠핑장", en: "Songjiho Auto Camping Site" },
    region: { ko: "강원 고성", en: "Goseong, Gangwon" },
    type: { ko: "호수 · 해변", en: "Lake and beach" },
    facilities: { ko: "전기·샤워·화장실·산책로", en: "Power, showers, toilets, walking path" },
    note: { ko: "송지호와 바다가 붙어 있어 일출·일몰을 모두 볼 수 있습니다.", en: "The lake meets the sea, so you get both sunrise and sunset." },
    url: "https://www.gocamping.or.kr/",
  },
] as const;

export const trails: readonly Trail[] = [
  {
    id: "bukhansan",
    name: { ko: "북한산", en: "Bukhansan" },
    region: { ko: "서울·경기", en: "Seoul / Gyeonggi" },
    course: { ko: "북한산성 탐방지원센터 → 백운대 (약 4시간)", en: "Bukhansanseong centre → Baegundae, about 4h" },
    note: { ko: "서울 도심에서 지하철로 접근합니다. 정상 구간은 바위라 장갑이 편합니다.", en: "Reachable by subway from central Seoul; the summit is rock, so gloves help." },
    url: "https://www.knps.or.kr/",
  },
  {
    id: "seoraksan",
    name: { ko: "설악산", en: "Seoraksan" },
    region: { ko: "강원 속초·인제", en: "Sokcho / Inje, Gangwon" },
    course: { ko: "비선대 → 대청봉은 장거리, 초보는 비선대·울산바위", en: "Biseondae for starters; Daecheongbong is a long day" },
    note: { ko: "10월 단풍철에는 탐방로가 통제될 수 있습니다. 국립공원 공지를 확인하세요.", en: "Trails can close in October foliage season; check national park notices." },
    url: "https://www.knps.or.kr/",
  },
  {
    id: "hallasan",
    name: { ko: "한라산", en: "Hallasan" },
    region: { ko: "제주", en: "Jeju" },
    course: { ko: "성판악 → 백록담 (왕복 9~10시간)", en: "Seongpanak → Baengnokdam, 9–10h round trip" },
    note: { ko: "정상 코스는 입산 시간이 정해져 있습니다. 겨울에는 아이젠이 필요합니다.", en: "The summit route has fixed entry times; crampons are needed in winter." },
    url: "https://www.knps.or.kr/",
  },
  {
    id: "jirisan",
    name: { ko: "지리산", en: "Jirisan" },
    region: { ko: "전남·전북·경남", en: "Jeonnam / Jeonbuk / Gyeongnam" },
    course: { ko: "중산리 → 천왕봉 (당일 왕복은 무리)", en: "Jungsanri → Cheonwangbong (not a day trip)" },
    note: { ko: "장거리 코스는 대피소 예약이 필요합니다. 예약은 몇 달 전에 마감됩니다.", en: "Long routes need shelter bookings, which close months ahead." },
    url: "https://www.knps.or.kr/",
  },
  {
    id: "odae",
    name: { ko: "오대산", en: "Odaesan" },
    region: { ko: "강원 평창", en: "Pyeongchang, Gangwon" },
    course: { ko: "상원사 → 비로봉 (약 3시간 30분)", en: "Sangwonsa → Birobong, about 3.5h" },
    note: { ko: "숲길 비중이 높아 초보도 걷기 편합니다. 겨울에는 눈길 주의.", en: "Mostly forest track, friendly to beginners; watch for snow in winter." },
    url: "https://www.knps.or.kr/",
  },
] as const;
