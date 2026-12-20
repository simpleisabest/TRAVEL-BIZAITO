/**
 * 전국 국립공원·해수욕장·스키장 가이드 (12곳).
 *
 * - 위치·주소·교통·주차·운영시간·문의·홈페이지는 운영기관·지자체·공공 안내를 2026-12-21 확인해 정리했습니다.
 * - 변동 가능한 운영시간·휴무·요금은 일정/시즌에 따라 다르며, 방문 전 공식 안내를 확인해야 합니다.
 * - 확인되지 않은 항목은 지어내지 않고 "공식 안내 확인"으로 적습니다.
 */
import type { PlaceGuide } from "@/data/place-guide";

export const parkGuides: readonly PlaceGuide[] = [
  {
    "no": 1,
    "slug": "seoraksan",
    "name": "설악산국립공원",
    "nameEn": "Seoraksan National Park",
    "region": "강원 속초",
    "regionEn": "Sokcho, Gangwon",
    "regionGroup": "강원",
    "typeLabel": "국립공원",
    "tagline": "울산바위와 대청봉, 금강산을 닮은 암봉이 펼쳐진 강원 대표 국립공원",
    "address": "강원특별자치도 속초시 설악산로 1091 (설악동)",
    "lat": 38.13409,
    "lng": 128.417217,
    "transit": "동서울·강남고속버스터미널에서 속초·양양 방면 시외버스로 온 뒤 속초시내에서 설악동(소공원) 방면 시내버스로 이동합니다. 설악동 소공원 입구에서 울산바위·비선대·대청봉 코스가 출발합니다.",
    "parking": "설악동 소공원 주차장(속초시 설악산로 1032)이 있고, 주차요금은 국립공원공단 요금안내에 금액 대신 주차장 관리실(033-636-4050) 문의로 안내됩니다. 오색·백담 등 다른 들머리에도 주차장이 있습니다.",
    "hours": "상시 개방 · 코스별 입산시간 통제(일몰 후~일출 2시간 전 탐방 제한 등)",
    "closed": "연중무휴(기상 악화·탐방로 통제 시 제한)",
    "phone": "033-801-0900 (설악산국립공원사무소)",
    "homepage": "https://www.knps.or.kr/",
    "summary": [
      "설악산국립공원은 1965년 우리나라 첫 국립공원으로 지정된 강원도 속초·양양·인제의 산악공원입니다. 울산바위, 비선대, 대청봉, 공룡능선, 토왕성폭포 등이 대표 명소입니다.",
      "속초 시내에서 설악동 소공원까지 버스로 20~30분이면 닿아 케이블카·비선대·울산바위 코스를 당일 코스로 걷기 좋습니다. 가을 단풍과 겨울 설경이 특히 유명합니다."
    ],
    "highlights": [
      "1965년 지정 국내 첫 국립공원",
      "울산바위·비선대·대청봉",
      "소공원에서 출발하는 대표 탐방로",
      "설악 케이블카·오색 주전골"
    ],
    "nearby": "설악 케이블카, 속초해수욕장, 속초 중앙시장, 청초호가 가깝습니다.",
    "tips": "산행 전 입산시간 통제 시간과 탐방로 통제 여부를 국립공원공단 홈페이지에서 확인하세요. 설악동 소공원 주차장은 주말에 혼잡합니다.",
    "faq": [
      {
        "q": "설악산국립공원 입장료는 있나요?",
        "a": "국립공원 입장료는 무료입니다. 다만 케이블카·주차 등은 별도 요금이 있습니다."
      },
      {
        "q": "설악산 사무소 전화번호는 무엇인가요?",
        "a": "설악산국립공원사무소 033-801-0900, 소공원 주차장 관리실 033-636-4050입니다."
      }
    ],
    "en": {
      "summary": "Seoraksan National Park, Korea's first national park (1965), is known for Ulsanbawi rock, Biseondae and Daecheongbong peak, about 20–30 minutes by bus from Sokcho."
    },
    "source": "국립공원공단·한국관광공사 안내, 2026-12-21 확인",
    "typeGroup": "국립공원",
    "cover": "/hotspots/img/parks/seoraksan.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoraksan National Park panorama 7.jpg’ (CC BY-SA 4.0, kallerna)",
    "qrPng": "/hotspots/qr/seoraksan.png",
    "qrSvg": "/hotspots/qr/seoraksan.svg"
  },
  {
    "no": 2,
    "slug": "bukhansan",
    "name": "북한산국립공원",
    "nameEn": "Bukhansan National Park",
    "region": "서울 성북",
    "regionEn": "Seongbuk-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "국립공원",
    "tagline": "백운대·인수봉·만경대 삼각암봉이 솟은 서울 도심 국립공원",
    "address": "서울특별시 성북구 보국문로 262 (정릉동)",
    "lat": 37.667593,
    "lng": 126.981439,
    "transit": "지하철 3호선 구파발역·녹번역, 6호선 불광역·독바위역 방면(불광·북한산성 코스), 4호선 수유역·한성대입구역 방면(우이·정릉 코스), 우이신설선 북한산우이역·4.19민주묘지역 방면으로 갈 수 있습니다. 들머리마다 코스가 달라 지도로 확인하세요.",
    "parking": "북한산성·정릉·우이동·도봉 등 들머리별 주차장이 있으나 주말·휴일에는 만차가 잦고 혼잡합니다. 지하철·버스로 접근하는 것이 편합니다.",
    "hours": "상시 개방 · 코스별 입산시간 통제",
    "closed": "연중무휴(기상·탐방로 통제 시 제한)",
    "phone": "02-909-0497 (북한산국립공원사무소)",
    "homepage": "https://www.knps.or.kr/",
    "summary": [
      "북한산국립공원은 서울 북부와 경기 고양·의정부에 걸쳐 있는 도심 속 국립공원입니다. 백운대·인수봉·만경대의 삼각암봉과 북한산성, 진관사·도선사 등이 있어 수도권에서 당일 산행지로 인기입니다.",
      "지하철과 버스로 들머리에 갈 수 있는 곳이 많아 차 없이도 오를 수 있습니다. 능선의 조망이 좋지만 바위 구간이 많아 등산화와 장갑을 준비하는 것이 좋습니다."
    ],
    "highlights": [
      "백운대·인수봉·만경대 삼각암봉",
      "북한산성·진관사·도선사 등 사찰",
      "서울 도심에서 지하철·버스로 접근",
      "능선 조망과 일몰 명소"
    ],
    "nearby": "북한산성, 진관사, 도선사, 불광천, 서울근교 유원지가 가깝습니다.",
    "tips": "주말에는 대중교통으로 접근하고, 일몰 시간에 맞춰 하산 시간을 정하세요. 암봉 구간은 미끄러울 수 있어 등산화를 꼭 챙기세요.",
    "faq": [
      {
        "q": "북한산국립공원 입장료는 있나요?",
        "a": "입장료는 무료이며, 주차장은 유료로 운영되는 곳이 있습니다."
      },
      {
        "q": "북한산국립공원사무소는 어디에 있나요?",
        "a": "서울특별시 성북구 보국문로 262에 있으며 대표전화는 02-909-0497입니다."
      }
    ],
    "en": {
      "summary": "Bukhansan National Park lies within Seoul and Gyeonggi-do, famous for Baegundae, Insubong and Mangyeongdae granite peaks reachable by subway and bus."
    },
    "source": "국립공원공단 북한산국립공원사무소 안내, 2026-12-21 확인",
    "typeGroup": "국립공원",
    "cover": "/hotspots/img/parks/bukhansan.jpg",
    "imageCredit": "위키미디어 공용 ‘Baegundae in BukHan Mt.jpg’ (CC BY-SA 4.0, Cube52)",
    "qrPng": "/hotspots/qr/bukhansan.png",
    "qrSvg": "/hotspots/qr/bukhansan.svg"
  },
  {
    "no": 3,
    "slug": "hallasan",
    "name": "한라산국립공원",
    "nameEn": "Hallasan National Park",
    "region": "제주",
    "regionEn": "Jeju, Jeju-do",
    "regionGroup": "제주",
    "typeLabel": "국립공원",
    "tagline": "남한 최고봉 백록담과 5대 탐방로가 있는 제주도 한가운데 국립공원",
    "address": "제주특별자치도 제주시 1100로 2070-61 (해안동)",
    "lat": 33.37618,
    "lng": 126.542499,
    "transit": "제주국제공항·제주시외버스터미널에서 1100도로·516도로 방면 버스를 이용해 어리목·성판악·관음사·영실 입구에서 내립니다. 성판악은 제주시 조천읍 516로 1865, 관음사는 제주시 산록북로 588, 영실은 서귀포시 영실로 248에 있습니다.",
    "parking": "성판악 주차장은 최대 156대(대형 5·일반 131·장애인 5·경형 8·전기차 7)이고, 대체 주차장으로 5.16도로변 환승주차장(제주국제대학교 인근, 199대, 무료)이 있습니다. 어리목·관음사·영실 주차장도 있습니다.",
    "hours": "상시 개방 · 탐방로별 입산시간 통제(성판악·관음사 정상 코스는 계절별 입산시간 기준 적용)",
    "closed": "연중무휴(기상 악화·탐방로 통제 시 제한)",
    "phone": "064-713-9950 (한라산국립공원관리소 어리목본소)",
    "homepage": "https://www.jeju.go.kr/hallasan/index.htm",
    "summary": [
      "한라산국립공원은 제주도 한가운데 솟은 남한 최고봉 한라산(해발 1,947m)과 백록담을 중심으로 한 국립공원입니다. 어리목·영실·관음사·성판악·돈내코 등 5개 탐방로가 있습니다.",
      "정상인 백록담은 성판악·관음사 코스로만 오를 수 있고, 탐방 예약제와 입산시간 통제가 운영됩니다. 어리목·영실 코스는 계곡·노송과 설경으로 인기입니다."
    ],
    "highlights": [
      "남한 최고봉 백록담(1,947m)",
      "어리목·영실·관음사·성판악·돈내코 5대 탐방로",
      "성판악 주차장 156대·환승주차장 199대",
      "탐방 예약제·입산시간 통제"
    ],
    "nearby": "제주 1100도로, 한라산박물관, 제주시내, 서귀포 중문 관광단지가 차로 이어집니다.",
    "tips": "정상 탐방은 예약·입산시간 확인이 필수이며, 날씨에 따라 통제될 수 있습니다. 산 정상은 체감 온도가 낮아 겉옷을 챙기세요.",
    "faq": [
      {
        "q": "한라산 정상은 어떻게 오르나요?",
        "a": "백록담에는 성판악 코스(편도 약 4시간 30분)나 관음사 코스를 통해서만 오를 수 있고, 탐방 예약과 입산시간 통제를 확인해야 합니다."
      },
      {
        "q": "한라산국립공원 전화번호는 무엇인가요?",
        "a": "어리목본소 064-713-9950, 성판악지소 064-725-9950, 관음사지소 064-756-9950, 영실지소 064-747-9950입니다."
      }
    ],
    "en": {
      "summary": "Hallasan National Park protects Jeju's 1,947 m volcanic peak and Baengnokdam crater, with five main trails including Seongpanak and Gwaneumsa to the summit."
    },
    "source": "제주특별자치도 한라산국립공원관리소 안내, 2026-12-21 확인",
    "typeGroup": "국립공원",
    "cover": "/hotspots/img/parks/hallasan.jpg",
    "imageCredit": "위키미디어 공용 ‘한라산 백록담.JPG’ (CC BY 2.0 kr, WooSeong Jeong)",
    "qrPng": "/hotspots/qr/hallasan.png",
    "qrSvg": "/hotspots/qr/hallasan.svg"
  },
  {
    "no": 4,
    "slug": "jirisan",
    "name": "지리산국립공원",
    "nameEn": "Jirisan National Park",
    "region": "경남 산청",
    "regionEn": "Sancheong, Gyeongnam",
    "regionGroup": "경남",
    "typeLabel": "국립공원",
    "tagline": "천왕봉과 노고단, 구례·남원·산청을 잇는 우리나라 첫 국립공원",
    "address": "경상남도 산청군 시천면 남명로 376 (지리산국립공원 경남사무소)",
    "lat": 35.331155,
    "lng": 127.65302,
    "transit": "KTX 남원역·구례구역, 구례버스터미널·산청 시외버스터미널에서 지리산 방면 시내·농어촌버스로 이동합니다. 주요 들머리는 구례 화엄사·천은사, 산청 중산리·대원사, 남원 뱀사골·달궁, 하동 화개 등입니다.",
    "parking": "대원사주차장·중산리주차장 등 들머리별 주차장이 있습니다. 성수기·주말에는 조기 만차가 잦아 대중교통을 권장합니다.",
    "hours": "상시 개방 · 지구별 입산시간 통제(동절기·하절기 기준 상이)",
    "closed": "연중무휴(기상·탐방로 통제 시 제한)",
    "phone": "055-970-1000 (지리산국립공원 경남사무소)",
    "homepage": "https://www.knps.or.kr/",
    "summary": [
      "지리산국립공원은 1967년 지정된 우리나라 첫 국립공원으로, 경남 산청·하동·함양과 전남 구례, 전북 남원에 걸쳐 있습니다. 천왕봉(1,915m)·노고단·반야봉과 화엄사·쌍계사·실상사 같은 고찰이 있습니다.",
      "지리산은 남부 지역의 대표 산악공원으로 둘레길과 10여 개 탐방코스가 있습니다. 노고단과 천왕봉 종주, 뱀사골·달궁 계곡, 구례 화엄사 코스가 대표적입니다."
    ],
    "highlights": [
      "1967년 지정 우리나라 첫 국립공원",
      "천왕봉·노고단·반야봉",
      "화엄사·쌍계사·실상사 등 고찰",
      "지리산 둘레길·뱀사골 계곡"
    ],
    "nearby": "구례 화엄사, 남원 실상사, 하동 쌍계사·화개장터, 산청 동의보감촌이 가깝습니다.",
    "tips": "지리산은 구간이 길어 당일 산행은 코스를 짧게 잡고, 종주는 숙박·식수 계획을 세우세요. 날씨와 탐방로 통제 여부를 미리 확인해야 합니다.",
    "faq": [
      {
        "q": "지리산국립공원 사무소 전화번호는 무엇인가요?",
        "a": "지리산국립공원 경남사무소 055-970-1000, 전북사무소 063-630-8900, 전남사무소 061-780-7700입니다."
      },
      {
        "q": "지리산 입장료가 있나요?",
        "a": "국립공원 입장료는 무료이며, 주차요금·사찰 문화재 관람료는 별도입니다."
      }
    ],
    "en": {
      "summary": "Jirisan National Park, Korea's first national park (1967), spans Gyeongsang and Jeolla provinces around Cheonwangbong peak, Nogodan and historic temples."
    },
    "source": "국립공원공단 지리산국립공원사무소 안내, 2026-12-21 확인",
    "typeGroup": "국립공원",
    "cover": "/hotspots/img/parks/jirisan.jpg",
    "imageCredit": "위키미디어 공용 ‘Korea-Mountain-Jirisan-15.jpg’ (CC BY 2.0, by eimoberg)",
    "qrPng": "/hotspots/qr/jirisan.png",
    "qrSvg": "/hotspots/qr/jirisan.svg"
  },
  {
    "no": 5,
    "slug": "gyeongju-national-park",
    "name": "경주국립공원",
    "nameEn": "Gyeongju National Park",
    "region": "경북 경주",
    "regionEn": "Gyeongju, Gyeongbuk",
    "regionGroup": "경북",
    "typeLabel": "국립공원",
    "tagline": "불국사·남산·토함산 등 신라 문화유산을 품은 우리나라 유일의 사적형 국립공원",
    "address": "경상북도 경주시 천북남로 12 (신평동)",
    "lat": 35.835639,
    "lng": 129.36433,
    "transit": "경주시외·고속버스터미널과 경주역·신경주역(KTX)에서 시내버스로 불국사·남산·토함산 입구로 이동합니다. 불국사·석굴암 방면 버스가 자주 운행합니다.",
    "parking": "불국사·석굴암·남산·토함산 등 지구별 주차장이 있으며 사찰·유료 주차장은 요금을 받습니다. 주말·단풍철에는 만차가 잦아 대중교통이 편합니다.",
    "hours": "상시 개방 · 지구별 입산시간 통제",
    "closed": "연중무휴(기상·탐방로 통제 시 제한)",
    "phone": "054-778-4100 (경주국립공원사무소)",
    "homepage": "https://www.knps.or.kr/",
    "summary": [
      "경주국립공원은 우리나라에서 유일한 사적형 국립공원입니다. 토함산·남산·단석산·구미산·화랑·소금강·서악·대본 등 8개 지구로 나뉘어 불국사·석굴암, 남산의 부처바위와 탑, 토함산 등 신라 문화유산을 품고 있습니다.",
      "경주 시내에서 버스로 20~40분이면 닿아 반나절 산행과 유적 답사를 함께 할 수 있습니다. 가을 단풍과 봄 벚꽃, 남산의 일몰이 특히 아름답습니다."
    ],
    "highlights": [
      "우리나라 유일의 사적형 국립공원",
      "불국사·석굴암·토함산 지구",
      "남산 부처바위·탑 유적",
      "경주 시내에서 버스로 접근"
    ],
    "nearby": "불국사·석굴암, 첨성대·대릉원, 보문관광단지, 황리단길이 가깝습니다.",
    "tips": "불국사와 석굴암은 별도 관람료가 있고 관람 시간이 정해져 있습니다. 남산 산행은 탑과 부처바위를 찾는 코스가 많아 지도·등산로 표지를 확인하세요.",
    "faq": [
      {
        "q": "경주국립공원은 어디에 있나요?",
        "a": "경북 경주시 일대에 여러 지구로 나뉘어 있으며, 경주국립공원사무소는 경주시 천북남로 12에 있습니다."
      },
      {
        "q": "불국사·석굴암 주차는 어떻게 하나요?",
        "a": "불국사·석굴암 주차장이 있으며 유료입니다. 주말과 단풍철에는 혼잡하니 대중교통이 편합니다."
      }
    ],
    "en": {
      "summary": "Gyeongju National Park is Korea's only historic national park, covering Bulguksa and Seokguram, Tohamsan and Namsan with Silla-era heritage."
    },
    "source": "국립공원공단 경주국립공원사무소·경주시 관광 안내, 2026-12-21 확인",
    "typeGroup": "국립공원",
    "cover": "/hotspots/img/parks/gyeongju-national-park.jpg",
    "imageCredit": "위키미디어 공용 ‘Gyeongju NP - from Tohamsan MT.jpg’ (CC BY-SA 4.0, Gfievet)",
    "qrPng": "/hotspots/qr/gyeongju-national-park.png",
    "qrSvg": "/hotspots/qr/gyeongju-national-park.svg"
  },
  {
    "no": 6,
    "slug": "haeundae-beach",
    "name": "해운대해수욕장",
    "nameEn": "Haeundae Beach",
    "region": "부산 해운대",
    "regionEn": "Haeundae-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "해수욕장",
    "tagline": "국내 최대 규모의 도심 해수욕장, 부산 여름의 대표 명소",
    "address": "부산광역시 해운대구 해운대해변로 264 (중동)",
    "lat": 35.159286,
    "lng": 129.158609,
    "transit": "부산 도시철도 2호선 해운대역 3·5번 출구에서 도보 약 5~8분입니다. 해운대역 버스 정류장에서 시내버스와 시티투어 버스를 이용할 수 있습니다.",
    "parking": "해운대해수욕장 공영주차장과 인근 유료 주차장이 있으나 성수기·주말에는 만차가 잦습니다. 도시철도 2호선 이용이 가장 편합니다.",
    "hours": "상시 개방 · 해수욕은 여름 개장 기간에만 운영",
    "closed": "연중무휴(개장 기간·기상에 따라 다름)",
    "phone": "051-749-5700 (해운대구 관광안내소)",
    "homepage": "https://www.haeundae.go.kr/",
    "summary": [
      "해운대해수욕장은 약 1.5km의 넓은 백사장과 얕은 물이 이어지는 부산의 대표 해수욕장입니다. 도심 한가운데 있어 맛집·카페·호텔이 해변 바로 뒤로 이어집니다.",
      "시원한 바다를 따라 동백섬과 달맞이길까지 걸을 수 있고, 겨울에는 해돋이 축제가 열립니다. 해운대역에서 도보권이라 대중교통으로 찾기 쉬운 곳입니다."
    ],
    "highlights": [
      "약 1.5km 백사장·얕은 수심",
      "동백섬·누리마루 APEC하우스 산책로",
      "해운대역 도보 약 5~8분",
      "여름 성수기 해수욕·겨울 해돋이"
    ],
    "nearby": "동백섬, 누리마루 APEC하우스, 달맞이길, 해운대시장, 해리단길이 도보권입니다.",
    "tips": "여름 성수기에는 인명구조원이 있는 안전 구역에서만 수영하고, 파라솔·튜브 대여는 공식 안내를 확인하세요. 해변은 모래날림·쓰레기 규제가 있을 수 있습니다.",
    "faq": [
      {
        "q": "해운대해수욕장은 언제 개장하나요?",
        "a": "해수욕은 보통 6~8월 여름 기간에 운영됩니다. 개장 기간과 안전관리 운영 시간은 해운대구 공식 안내를 확인하세요."
      },
      {
        "q": "주차는 어디에 하나요?",
        "a": "해수욕장 공영주차장과 인근 유료 주차장이 있으나 성수기·주말에는 만차가 잦아 도시철도 2호선 해운대역 이용이 편합니다."
      }
    ],
    "en": {
      "summary": "Haeundae Beach is Busan's best-known city beach with a 1.5 km white-sand shoreline, a short walk from Haeundae Station on Metro Line 2."
    },
    "source": "부산광역시 해운대구·한국관광공사 안내, 2026-12-21 확인",
    "typeGroup": "해수욕장",
    "cover": "/hotspots/img/parks/haeundae-beach.jpg",
    "imageCredit": "위키미디어 공용 ‘Haeundae Beach 20200522 005.jpg’ (CC BY-SA 4.0, Mobius6)",
    "qrPng": "/hotspots/qr/haeundae-beach.png",
    "qrSvg": "/hotspots/qr/haeundae-beach.svg"
  },
  {
    "no": 7,
    "slug": "gwangalli-beach",
    "name": "광안리해수욕장",
    "nameEn": "Gwangalli Beach",
    "region": "부산 수영",
    "regionEn": "Suyeong-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "해수욕장",
    "tagline": "광안대교 야경과 카페 거리가 어우러진 부산의 밤 명소",
    "address": "부산광역시 수영구 광안해변로 219 (광안동)",
    "lat": 35.150888,
    "lng": 129.116781,
    "transit": "부산 도시철도 2호선 광안역 5번 출구에서 도보 약 13분(약 800m)입니다. 시내버스 42·62번 등이 ‘광안리해수욕장’ 정류장에 정차합니다.",
    "parking": "광안리해수욕장 공영주차장과 인근 공영·민영 주차장이 있으나 주말·야간에는 혼잡합니다. 대중교통이 편합니다.",
    "hours": "상시 개방 · 해수욕은 여름 개장 기간에만 운영",
    "closed": "연중무휴(개장 기간·기상에 따라 다름)",
    "phone": "051-622-4251 (광안리해수욕장)",
    "homepage": "https://www.suyeong.go.kr/",
    "summary": [
      "광안리해수욕장은 약 750m 길이의 해변에서 광안대교와 해운대 마린시티 야경을 한눈에 볼 수 있는 부산의 대표 야경 명소입니다. 여름 해수욕장으로도 인기이며, 해변 뒤로 카페·음식점·펍이 이어집니다.",
      "밤에는 광안대교 조명과 바다 풍경을 보려는 사람들로 북적이고, 봄~가을에는 광안리 M 드론라이트쇼가 열립니다(일정은 공식 안내 확인)."
    ],
    "highlights": [
      "광안대교·마린시티 야경 전망",
      "약 750m 해변과 카페 거리",
      "광안리 M 드론라이트쇼(일정 확인)",
      "2호선 광안역 도보 약 13분"
    ],
    "nearby": "광안대교, 민락수변공원, 광안리 카페 거리, 수영사적공원이 가깝습니다.",
    "tips": "드론쇼·불꽃축제 날에는 인파가 매우 많아 대중교통이 편합니다. 해변 카페·식당은 영업시간이 수시로 바뀌니 방문 전 확인하세요.",
    "faq": [
      {
        "q": "광안리 야경은 어디서 보면 좋나요?",
        "a": "광안리해수욕장 백사장과 광안대교가 보이는 해변로가 대표적인 야경 명소입니다."
      },
      {
        "q": "해변 수영은 언제 가능한가요?",
        "a": "해수욕은 보통 여름 개장 기간에만 운영되며, 개장 기간과 안전관리 시간은 수영구 공식 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Gwangalli Beach in Suyeong-gu is Busan's night-view hotspot facing Gwangan Bridge, with a 750 m beach, cafés and seasonal drone light shows."
    },
    "source": "부산광역시 수영구·비짓부산 안내, 2026-12-21 확인",
    "typeGroup": "해수욕장",
    "cover": "/hotspots/img/parks/gwangalli-beach.jpg",
    "imageCredit": "위키미디어 공용 ‘Gwangalli Beach.jpg’ (CC BY 2.0, Chelsea Hicks)",
    "qrPng": "/hotspots/qr/gwangalli-beach.png",
    "qrSvg": "/hotspots/qr/gwangalli-beach.svg"
  },
  {
    "no": 8,
    "slug": "gyeongpo-beach",
    "name": "경포해수욕장",
    "nameEn": "Gyeongpo Beach",
    "region": "강원 강릉",
    "regionEn": "Gangneung, Gangwon",
    "regionGroup": "강원",
    "typeLabel": "해수욕장",
    "tagline": "경포호와 소나무 숲이 바다와 만나는 강릉 대표 해수욕장",
    "address": "강원특별자치도 강릉시 창해로 514 (안현동)",
    "lat": 37.803848,
    "lng": 128.909912,
    "transit": "강릉역·강릉시외버스터미널에서 경포해변 방면 시내버스로 약 20~30분 걸립니다. KTX 강릉역에서 택시로 약 15~20분 거리입니다.",
    "parking": "경포해변 주변 공영주차장 8곳(약 922면)이 모두 무료·24시간으로 운영됩니다. 해변 가까이에 해안로·창해로 주차장이 있고, 큰 주차장은 경포호수광장 주차장(285면)입니다.",
    "hours": "상시 개방 · 해수욕은 여름 개장 기간에만 운영",
    "closed": "연중무휴(개장 기간·기상에 따라 다름)",
    "phone": "033-640-4531 (강릉시 관광안내)",
    "homepage": "https://www.gn.go.kr/tour/",
    "summary": [
      "경포해수욕장은 경포호와 울창한 소나무 숲을 끼고 있는 강릉의 대표 해수욕장입니다. 완만한 백사장과 얕은 수심으로 가족 여행객이 많이 찾습니다.",
      "해변 바로 뒤로 경포호, 경포대, 초당순두부 마을이 이어져 바다와 호수를 함께 둘러보기 좋습니다. 주변 공영주차장이 무료로 운영되어 차로 오기에도 편합니다."
    ],
    "highlights": [
      "경포호·경포대·소나무 숲",
      "완만한 백사장과 가족 여행",
      "무료 공영주차장 약 922면",
      "초당순두부 마을 인접"
    ],
    "nearby": "경포호, 경포대, 초당순두부 마을, 강릉 커피거리(안목)가 가깝습니다.",
    "tips": "여름 개장 기간에는 샤워장(유료)이 운영되고, 성수기 주변 도로가 혼잡합니다. 일출·일몰 시간에 맞춰 방문하면 좋습니다.",
    "faq": [
      {
        "q": "경포해수욕장 주차장은 무료인가요?",
        "a": "경포해변 주변 공영주차장 8곳(약 922면)이 무료·24시간으로 안내되어 있습니다. 현장 표지를 확인하세요."
      },
      {
        "q": "경포대와 가깝나요?",
        "a": "네, 해변에서 도보권이며 경포호를 따라 경포대까지 걸을 수 있습니다."
      }
    ],
    "en": {
      "summary": "Gyeongpo Beach in Gangneung sits between Gyeongpo Lake and pine forest, with a gentle sandy shore and about 922 free public parking spaces nearby."
    },
    "source": "강릉시 관광포털·한국관광공사 안내, 2026-12-21 확인",
    "typeGroup": "해수욕장",
    "cover": "/hotspots/img/parks/gyeongpo-beach.jpg",
    "imageCredit": "위키미디어 공용 ‘Gyeongpo Beach 2.jpg’ (CC BY-SA 4.0, Christophe95)",
    "qrPng": "/hotspots/qr/gyeongpo-beach.png",
    "qrSvg": "/hotspots/qr/gyeongpo-beach.svg"
  },
  {
    "no": 9,
    "slug": "sokcho-beach",
    "name": "속초해수욕장",
    "nameEn": "Sokcho Beach",
    "region": "강원 속초",
    "regionEn": "Sokcho, Gangwon",
    "regionGroup": "강원",
    "typeLabel": "해수욕장",
    "tagline": "설악산과 청초호 사이, 속초 대표 해수욕장",
    "address": "강원특별자치도 속초시 해오름로 190 (청호동)",
    "lat": 38.188131,
    "lng": 128.605664,
    "transit": "속초고속버스터미널·속초시외버스터미널에서 해수욕장 방면 시내버스로 약 10~15분 걸립니다. 속초해수욕장 정류장에서 내리면 도보 수분 거리입니다.",
    "parking": "속초해수욕장 제1~3공영주차장이 있습니다(제1 208면·제2 186면·제3 109면). 비수기 2시간 이내 1,000원, 성수기 1일 10,000원이며 운영 요금은 속초시시설관리공단 공식 안내를 확인하세요.",
    "hours": "상시 개방 · 해수욕은 여름 개장 기간에만 운영",
    "closed": "연중무휴(개장 기간·기상에 따라 다름)",
    "phone": "033-631-6055 (속초해수욕장) · 033-639-2027 (해수욕장종합관리사무소)",
    "homepage": "https://www.sokchotour.com",
    "summary": [
      "속초해수욕장은 속초 도심과 설악산 사이에 자리한 해수욕장입니다. 백사장과 파도가 부드럽고, 해변 뒤로 속초 시내 상권이 가까워 숙소와 식사를 함께 해결하기 좋습니다.",
      "해변 끝자락에는 속초아이 대관람차와 엑스포 잔디광장이 있고, 속초 중앙시장·아바이마을·영금정도 가까워 속초 여행의 중심으로 삼기 좋은 곳입니다."
    ],
    "highlights": [
      "속초 도심과 가까운 해수욕장",
      "속초아이 대관람차·엑스포광장",
      "공영주차장 3곳 503면",
      "속초 중앙시장·아바이마을 접근"
    ],
    "nearby": "속초 중앙시장, 아바이마을, 영금정, 청초호, 설악산(설악동)이 가깝습니다.",
    "tips": "여름 성수기에는 주차요금이 오르고 도로가 혼잡합니다. 비수기에는 해변을 산책하고 속초 시내를 함께 둘러보기 좋습니다.",
    "faq": [
      {
        "q": "속초해수욕장 주차요금은 얼마인가요?",
        "a": "비수기 2시간 이내 1,000원, 성수기(7.1~8.31) 1일 10,000원으로 안내되어 있습니다. 공식 안내를 확인하세요."
      },
      {
        "q": "설악산까지 얼마나 걸리나요?",
        "a": "속초 시내에서 설악동 소공원까지 버스로 약 20~30분 걸립니다."
      }
    ],
    "en": {
      "summary": "Sokcho Beach sits between the town and Seoraksan, with three public parking lots and easy access to Sokcho Jungang Market and the island village."
    },
    "source": "속초시시설관리공단·속초시 문화관광 안내, 2026-12-21 확인",
    "typeGroup": "해수욕장",
    "cover": "/hotspots/img/parks/sokcho-beach.jpg",
    "imageCredit": "위키미디어 공용 ‘Sokcho, Sokcho Beach.jpg’ (CC BY-SA 4.0, Dr. Thomas Liptak)",
    "qrPng": "/hotspots/qr/sokcho-beach.png",
    "qrSvg": "/hotspots/qr/sokcho-beach.svg"
  },
  {
    "no": 10,
    "slug": "hyeopjae-beach",
    "name": "협재해수욕장",
    "nameEn": "Hyeopjae Beach",
    "region": "제주 한림",
    "regionEn": "Hallim, Jeju",
    "regionGroup": "제주",
    "typeLabel": "해수욕장",
    "tagline": "비양도와 에메랄드빛 바다가 보이는 제주 서쪽 명품 해변",
    "address": "제주특별자치도 제주시 한림읍 한림로 329-10 (협재리)",
    "lat": 33.394233,
    "lng": 126.240817,
    "transit": "제주국제공항·제주시외버스터미널에서 한림·고산 방면 시외버스를 타고 한림읍에서 협재해수욕장 방면 버스로 환승합니다. 공항에서 차로 약 40~50분 거리입니다.",
    "parking": "협재해수욕장 공영주차장(1~4주차장)이 있습니다. 1주차장은 무료, 2·3·4주차장은 시기별로 유료 전환될 수 있어 현장 안내를 확인하세요.",
    "hours": "상시 개방 · 해수욕은 여름 개장 기간에만 운영",
    "closed": "연중무휴(개장 기간·기상에 따라 다름)",
    "phone": "064-728-3981 (협재해수욕장 종합상황실)",
    "homepage": "https://www.visitjeju.net/",
    "summary": [
      "협재해수욕장은 제주시 한림읍 서쪽에 있는 해수욕장으로, 맑은 에메랄드빛 바다와 모래사장, 건너편 비양도 풍경이 어우러져 제주 서쪽의 대표 해변으로 꼽힙니다.",
      "해변 옆으로 한림공원과 금능해수욕장이 이어져 있고, 한림읍 상권에서 식사와 장을 해결하기 좋습니다. 일몰과 야경이 아름다워 저녁 방문객도 많습니다."
    ],
    "highlights": [
      "에메랄드빛 바다·비양도 전망",
      "한림공원·금능해수욕장 인접",
      "공영주차장 1~4주차장",
      "제주 서쪽 일몰 명소"
    ],
    "nearby": "한림공원, 금능해수욕장, 협재리 카페 거리, 한림읍 상권이 가깝습니다.",
    "tips": "여름 개장 기간에는 안전요원이 있는 구역에서만 수영하세요. 해변 파라솔·평상은 유료로 운영될 수 있고, 주차장은 주말마다 만차가 잦습니다.",
    "faq": [
      {
        "q": "협재해수욕장은 언제 개장하나요?",
        "a": "보통 6월 말~9월 초 해수욕장으로 운영되며, 해마다 기간이 다를 수 있어 제주시·비짓제주 안내를 확인하세요."
      },
      {
        "q": "주차요금은 무료인가요?",
        "a": "1주차장은 무료로 안내되며, 2~4주차장은 시기별로 유료 전환될 수 있습니다. 현장 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Hyeopjae Beach on Jeju's west coast is known for turquoise water, white sand and views of Biyangdo island, next to Hallim Park."
    },
    "source": "제주특별자치도·비짓제주·한국관광공사 안내, 2026-12-21 확인",
    "typeGroup": "해수욕장",
    "cover": "/hotspots/img/parks/hyeopjae-beach.jpg",
    "imageCredit": "위키미디어 공용 ‘Hyeopjae.jpg’ (CC BY-SA 4.0, Lcarrion88)",
    "qrPng": "/hotspots/qr/hyeopjae-beach.png",
    "qrSvg": "/hotspots/qr/hyeopjae-beach.svg"
  },
  {
    "no": 11,
    "slug": "muju-resort",
    "name": "무주덕유산리조트",
    "nameEn": "Muju Deogyusan Resort",
    "region": "전북 무주",
    "regionEn": "Muju, Jeonbuk",
    "regionGroup": "전북",
    "typeLabel": "스키장·리조트",
    "tagline": "덕유산 자락에 자리한 한국 대표 산악형 스키·사계절 리조트",
    "address": "전북특별자치도 무주군 설천면 만선로 185 (심곡리)",
    "lat": 35.881592,
    "lng": 127.739111,
    "transit": "전주시외버스터미널·무주시외버스터미널·대전복합터미널에서 무주덕유산리조트 방면 시외·농어촌버스가 운행됩니다. KTX 남원역·익산역에서 버스·택시로 이동할 수 있습니다.",
    "parking": "리조트 부설 주차장이 있습니다. 객실 투숙객·리프트 이용객 할인과 요금은 리조트 공식 안내를 확인하세요.",
    "hours": "스키장·리프트 운영은 시즌·기상·주간/야간에 따라 다름",
    "closed": "시즌·기상에 따라 다름(비수기 리프트 운휴 가능)",
    "phone": "063-322-9000 (무주덕유산리조트)",
    "homepage": "https://www.mdysresort.com/",
    "summary": [
      "무주덕유산리조트는 덕유산국립공원 자락에 있는 사계절 종합휴양지입니다. 1990년 개장한 국내 대표 산악형 스키장으로, 겨울에는 슬로프와 리프트, 사계절에는 골프·호텔·콘도 시설을 운영합니다.",
      "리조트 뒤로 덕유산 설천봉·향적봉으로 이어지는 케이블카와 등산로가 있어 스키와 산행을 함께 즐길 수 있습니다. 전주에서 차로 약 1시간, 대전에서 약 1시간 20분 거리입니다."
    ],
    "highlights": [
      "1990년 개장 국내 대표 산악형 스키장",
      "덕유산 설천봉 케이블카·등산로",
      "사계절 골프·리조트 시설",
      "전주·대전에서 차로 약 1시간~1시간 30분"
    ],
    "nearby": "덕유산국립공원(구천동 계곡·향적봉), 무주 반딧불이 축제장, 무주 양수발전소가 가깝습니다.",
    "tips": "겨울 성수기·주말에는 리프트 대기 줄이 길어 온라인 예매와 개장 시간을 확인하는 것이 좋습니다. 눈길 운전에 대비해 체인·스노타이어를 준비하세요.",
    "faq": [
      {
        "q": "무주덕유산리조트는 언제 문을 여나요?",
        "a": "사계절 리조트로 운영되며, 스키장·리프트 운영 기간과 시간은 시즌·기상에 따라 달라 공식 안내를 확인해야 합니다."
      },
      {
        "q": "리조트 전화번호는 무엇인가요?",
        "a": "063-322-9000입니다."
      }
    ],
    "en": {
      "summary": "Muju Deogyusan Resort is a four-season mountain resort beneath Deogyusan National Park, opened in 1990 as one of Korea's major ski resorts."
    },
    "source": "무주덕유산리조트 공식 홈페이지·한국관광공사 안내, 2026-12-21 확인",
    "typeGroup": "스키장",
    "cover": "/hotspots/img/parks/muju-resort.jpg",
    "imageCredit": "위키미디어 공용 ‘Mujugun County 31 (16858966312).jpg’ (CC BY-SA 2.0, Republic of Korea from Seoul, Republic of Korea)",
    "qrPng": "/hotspots/qr/muju-resort.png",
    "qrSvg": "/hotspots/qr/muju-resort.svg"
  },
  {
    "no": 12,
    "slug": "yongpyong-resort",
    "name": "모나용평(용평리조트)",
    "nameEn": "Mona Yongpyong Resort",
    "region": "강원 평창",
    "regionEn": "Pyeongchang, Gangwon",
    "regionGroup": "강원",
    "typeLabel": "스키장·리조트",
    "tagline": "발왕산 아래 펼쳐진 한국 스키의 산실, 2018 평창올림픽 활강 무대",
    "address": "강원특별자치도 평창군 대관령면 올림픽로 715 (용산리)",
    "lat": 37.628151,
    "lng": 128.677729,
    "transit": "서울 강변역·동서울터미널에서 평창·강릉·용평 방면 시외버스가 운행되고, KTX 평창역·진부역에서 용평리조트 방면 셔틀·택시를 이용할 수 있습니다. 대관령IC에서 차로 약 10분입니다.",
    "parking": "드래곤밸리호텔 전·후면 주차장과 그린피아콘도 지하주차장이 있습니다. 2026년 12월 4일부터 일반 방문객은 기본 30분 무료, 초과 시 10분당 1,000원, 1일 최대 40,000원이며 객실 투숙객은 객실 면수에 따라 무료입니다.",
    "hours": "스키장·리프트 운영은 시즌·기상·주간/야간에 따라 다름",
    "closed": "시즌·기상에 따라 다름(비수기 리프트 운휴 가능)",
    "phone": "033-335-5757 (모나용평 대표)",
    "homepage": "https://www.yongpyong.co.kr/",
    "summary": [
      "모나용평(용평리조트)은 강원도 평창 대관령 발왕산 기슭에 있는 국내 대표 스키 리조트입니다. 1975년 개장한 한국 스키의 산실로, 2018 평창동계올림픽 알파인 활강 경기가 열린 곳입니다.",
      "겨울에는 다양한 슬로프와 리프트, 골프·호텔·콘도 시설이 사계절 운영됩니다. 발왕산 케이블카와 스카이워크도 있어 사계절 관광객이 찾습니다."
    ],
    "highlights": [
      "1975년 개장 한국 스키의 산실",
      "2018 평창올림픽 활강 경기 무대",
      "발왕산 케이블카·스카이워크",
      "드래곤밸리호텔·그린피아콘도"
    ],
    "nearby": "대관령 양떼목장, 발왕산, 평창 알펜시아, 강릉·정선 여행지가 가깝습니다.",
    "tips": "겨울 주말·성수기에는 주차장이 붐비고 리프트 대기 시간이 깁니다. 2026년 12월부터 호텔·콘도 주차장에 유료 관제가 적용되니 사전 정산기를 확인하세요.",
    "faq": [
      {
        "q": "모나용평 주차요금은 얼마인가요?",
        "a": "2026년 12월 4일부터 일반 방문객은 기본 30분 무료, 초과 시 10분당 1,000원, 1일 최대 40,000원입니다. 객실 투숙객은 무료 조건이 적용됩니다."
      },
      {
        "q": "서울에서 대중교통으로 어떻게 가나요?",
        "a": "강변역·동서울터미널에서 용평·평창 방면 시외버스를 이용하거나 KTX 평창역·진부역에서 셔틀·택시를 이용할 수 있습니다."
      }
    ],
    "en": {
      "summary": "Mona Yongpyong Resort in Pyeongchang opened in 1975 and hosted the 2018 Winter Olympics alpine events, with slopes, a cable car to Balwangsan and four-season facilities."
    },
    "source": "모나용평 공식 홈페이지·한국관광공사 안내, 2026-12-21 확인",
    "typeGroup": "스키장",
    "cover": "/hotspots/img/parks/yongpyong-resort.jpg",
    "imageCredit": "위키미디어 공용 ‘Ski slopes of YongPyong Resort, 2013-03-10.jpg’ (CC0, Kalatpadai)",
    "qrPng": "/hotspots/qr/yongpyong-resort.png",
    "qrSvg": "/hotspots/qr/yongpyong-resort.svg"
  }
];

export function parkBySlug(slug: string): PlaceGuide | undefined {
  return parkGuides.find((guide) => guide.slug === slug);
}

export function parkPath(slug: string): string {
  return `/parks/${slug}/`;
}

export function parkPathEn(slug: string): string {
  return `/en/parks/${slug}/`;
}
