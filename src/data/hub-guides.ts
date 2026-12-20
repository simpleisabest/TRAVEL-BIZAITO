/**
 * 전국 KTX역·공항·터미널·크루즈 기항지 가이드 (12곳).
 *
 * - 위치·주소·교통·주차·운영시간·문의·홈페이지는 운영기관·지자체·공공 안내를 2026-12-21 확인해 정리했습니다.
 * - 변동 가능한 운영시간·휴무·요금은 일정/시즌에 따라 다르며, 방문 전 공식 안내를 확인해야 합니다.
 * - 확인되지 않은 항목은 지어내지 않고 "공식 안내 확인"으로 적습니다.
 */
import type { PlaceGuide } from "@/data/place-guide";

export const hubGuides: readonly PlaceGuide[] = [
  {
    "no": 1,
    "slug": "seoul-station",
    "name": "서울역",
    "nameEn": "Seoul Station",
    "region": "서울 중구",
    "regionEn": "Jung-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "KTX·철도역",
    "tagline": "KTX·일반열차·공항철도·지하철 1·4호선이 모이는 서울의 관문",
    "address": "서울특별시 중구 한강대로 405 (봉래동2가)",
    "lat": 37.553887,
    "lng": 126.969881,
    "transit": "지하철 1·4호선 서울역, 공항철도(AREX)·경의중앙선 서울역이 모두 연결됩니다. KTX·ITX·무궁화 등 일반열차가 정차하며, 서울역 버스환승센터에서 시내버스와 공항버스를 이용할 수 있습니다.",
    "parking": "KTX빌딩 주차장(공항철도 15번 출구 옆, 99~114면·유료)과 공항철도·롯데마트 주차장이 따로 운영됩니다. 주차면이 적고 요금이 높아 장거리 열차 이용객은 대중교통을 권장합니다.",
    "hours": "역사 첫차~막차 운행 · KTX·공항철도 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1544-7788 (코레일 고객센터)",
    "homepage": "https://www.letskorail.com/",
    "summary": [
      "서울역은 경부선·호남선 등 KTX와 일반열차가 출발하는 서울의 대표 철도역입니다. 1·4호선 지하철과 공항철도, 경의중앙선이 만나 서울 시내와 인천공항, 지방 도시를 한 번에 이어 줍니다.",
      "1925년에 지은 옛 서울역사(문화역서울284)와 새 역사가 나란히 있어 구경할 거리가 있고, 롯데마트·롯데아울렛과 연결된 민자역사에는 식당가와 매장이 모여 있습니다. 숭례문·남대문시장·명동도 가까워 도보 여행의 출발점으로 좋습니다."
    ],
    "highlights": [
      "KTX·일반열차·공항철도·지하철 1·4호선 환승",
      "문화역서울284(옛 서울역사)와 새 역사",
      "롯데마트·롯데아울렛 민자역사",
      "서울역 버스환승센터·공항버스"
    ],
    "nearby": "문화역서울284, 숭례문, 남대문시장, 명동, 남산이 도보권이거나 지하철로 한두 정거장 거리입니다.",
    "tips": "주차장이 좁고 요금이 비싸 열차 이용객도 대중교통이 편합니다. 공항철도 직통열차와 일반열차 타는 곳이 다르니 표지판과 출구 번호를 확인하세요.",
    "faq": [
      {
        "q": "서울역에서 공항철도로 인천공항까지 갈 수 있나요?",
        "a": "네. 공항철도(AREX) 서울역에서 인천국제공항 제1·2여객터미널로 갈 수 있습니다. 직통열차와 일반열차 운행 시간·요금은 공항철도 공식 안내를 확인하세요."
      },
      {
        "q": "서울역 주차는 어디에 하나요?",
        "a": "KTX빌딩 주차장과 공항철도·롯데마트 주차장이 따로 운영됩니다. 주차면이 적어 장거리 열차 이용객은 대중교통이 편합니다."
      },
      {
        "q": "서울역은 언제 여나요?",
        "a": "열차 운행 시간은 첫차~막차 시간표에 따라 다르며, 역사는 연중무휴로 운영됩니다. 열차 시간은 코레일 공식 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Seoul Station is the capital's main rail hub with KTX, regular trains, the AREX airport railway and Subway Lines 1 and 4, next to the 1925 old station building (Culture Station Seoul 284)."
    },
    "source": "코레일·공항철도·서울시 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/seoul-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoul-station-20181122-072342.jpg’ (CC BY-SA 4.0, LERK)",
    "qrPng": "/hotspots/qr/seoul-station.png",
    "qrSvg": "/hotspots/qr/seoul-station.svg"
  },
  {
    "no": 2,
    "slug": "yongsan-station",
    "name": "용산역",
    "nameEn": "Yongsan Station",
    "region": "서울 용산",
    "regionEn": "Yongsan-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "KTX·철도역",
    "tagline": "KTX·호남선·전라선이 출발하는 서울 서남부 철도 허브",
    "address": "서울특별시 용산구 한강대로23길 55 (한강로3가)",
    "lat": 37.529071,
    "lng": 126.965918,
    "transit": "지하철 1호선·경의중앙선 용산역과 연결되며 KTX·ITX-새마을·무궁화 등 일반열차가 정차합니다. 아이파크몰 용산점과 바로 이어져 있고, 4호선 신용산역도 도보 약 5분 거리입니다.",
    "parking": "용산역과 연결된 아이파크몰 용산점 주차장(해·달·별)이 있습니다. 기본 10분 1,500원, 24시간 무인 운영이며 요금·할인은 아이파크몰 공식 안내를 확인하세요.",
    "hours": "역사 첫차~막차 운행 · KTX·일반열차 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1544-7788 (코레일 고객센터)",
    "homepage": "https://www.letskorail.com/",
    "summary": [
      "용산역은 KTX 호남선·전라선과 일반열차가 출발하는 서울 서남부의 철도 관문입니다. 1호선과 경의중앙선이 정차하고, 아이파크몰 용산점과 신라아이파크면세점이 연결된 복합역사로 장을 보거나 식사하기에도 편합니다.",
      "한강과 가깝고 국립중앙박물관, 용리단길, 이촌동 한강공원이 주변에 있어 열차를 타기 전후로 둘러보기 좋습니다. 용산역 광장에는 시내버스와 택시 승강장이 모여 있습니다."
    ],
    "highlights": [
      "KTX 호남선·전라선 출발역",
      "지하철 1호선·경의중앙선 환승",
      "아이파크몰 용산점·신라아이파크면세점",
      "국립중앙박물관·한강공원 도보권"
    ],
    "nearby": "국립중앙박물관, 용리단길, 신용산역 상권, 이촌한강공원이 가깝습니다.",
    "tips": "주차는 아이파크몰 주차장을 이용하지만 주말에는 혼잡합니다. KTX·열차 승차권은 자동발매기 또는 코레일 앱에서 미리 확인하세요.",
    "faq": [
      {
        "q": "용산역에는 어떤 열차가 정차하나요?",
        "a": "KTX 호남선·전라선과 ITX-새마을, 무궁화 등 일반열차가 정차합니다. 운행 시간표는 코레일 공식 안내를 확인하세요."
      },
      {
        "q": "용산역 주차장은 어디인가요?",
        "a": "역과 연결된 아이파크몰 용산점 주차장(해·달·별)을 이용합니다. 요금과 할인은 아이파크몰 공식 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Yongsan Station is a major Seoul rail hub for KTX Honam and Jeolla lines, Subway Line 1 and the Gyeongui-Jungang Line, connected to I'Park Mall and near the National Museum of Korea."
    },
    "source": "코레일·아이파크몰 용산점 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/yongsan-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Yongsan Station 20230408 006.jpg’ (CC BY-SA 4.0, Mobius6)",
    "qrPng": "/hotspots/qr/yongsan-station.png",
    "qrSvg": "/hotspots/qr/yongsan-station.svg"
  },
  {
    "no": 3,
    "slug": "suseo-station",
    "name": "수서역",
    "nameEn": "Suseo Station",
    "region": "서울 강남",
    "regionEn": "Gangnam-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "SRT·철도역",
    "tagline": "SRT 수서고속철도와 3호선·수인분당선·GTX-A가 만나는 강남 고속철도역",
    "address": "서울특별시 강남구 밤고개로 99 (수서동)",
    "lat": 37.488223,
    "lng": 127.100478,
    "transit": "SRT 수서평택고속선 수서역과 수도권 전철 3호선·수인분당선 수서역이 지하 환승 통로로 연결됩니다. GTX-A 수서역도 함께 이용할 수 있으며, 지하철 역과 고속철도 역사의 출구 번호가 서로 달라 확인이 필요합니다.",
    "parking": "SRT 수서역 주차타워(밤고개로 99, 739면)가 2025년 12월 새로 문을 열었습니다. 기본 30분 3,000원, 추가 10분당 1,000원, SRT 이용 시 30% 할인이며 카드 전용으로 운영됩니다.",
    "hours": "역사 첫차~막차 운행 · SRT·지하철 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1800-1472 (SR 고객센터)",
    "homepage": "https://etk.srail.kr/",
    "summary": [
      "수서역은 SRT(수서고속철도)가 출발하는 강남권 고속철도역입니다. 수서에서 출발한 SRT가 동탄·지제·천안아산·대전·대구·부산·광주송정 등으로 이어집니다.",
      "3호선과 수인분당선, GTX-A가 만나 이동이 편리하고, 서울 지하철로 강남·잠실·강북까지 빠르게 갈 수 있습니다. 주변은 수서택지지구와 탄천이 가깝습니다."
    ],
    "highlights": [
      "SRT 수서평택고속선 출발역",
      "지하철 3호선·수인분당선·GTX-A 환승",
      "739면 신축 SRT 주차타워",
      "강남·잠실·탄천 접근성"
    ],
    "nearby": "탄천과 탄천어울림공원, 수서택지지구 상권이 가깝고 3호선으로 강남·압구정 방면 이동이 편리합니다.",
    "tips": "SRT 역사와 지하철 역사의 출구 번호가 서로 다르니 약속 장소를 정할 때 고속철도인지 지하철인지 확인하세요. 주차타워는 카드 전용입니다.",
    "faq": [
      {
        "q": "수서역에서 SRT를 타려면 어디로 가야 하나요?",
        "a": "밤고개로 99의 SRT 수서역으로 가면 되며, 지하철 수서역과 지하 환승 통로로 연결됩니다. 출구 번호는 지하철과 고속철도가 서로 다릅니다."
      },
      {
        "q": "수서역 주차장 요금은 얼마인가요?",
        "a": "기본 30분 3,000원, 추가 10분당 1,000원이며 SRT 이용 시 30% 할인이 됩니다. 자세한 요금은 SR 공식 안내를 확인하세요."
      },
      {
        "q": "수서역은 어떤 지하철이 지나가나요?",
        "a": "3호선과 수인분당선, GTX-A가 정차합니다."
      }
    ],
    "en": {
      "summary": "Suseo Station is the Seoul terminus of the SRT high-speed railway, connected with Subway Line 3, the Suin-Bundang Line and GTX-A in Gangnam."
    },
    "source": "SR·코레일 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/suseo-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Suseo SRT station.jpg’ (CC BY-SA 4.0, Minseong Kim)",
    "qrPng": "/hotspots/qr/suseo-station.png",
    "qrSvg": "/hotspots/qr/suseo-station.svg"
  },
  {
    "no": 4,
    "slug": "busan-station",
    "name": "부산역",
    "nameEn": "Busan Station",
    "region": "부산 동구",
    "regionEn": "Dong-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "KTX·철도역",
    "tagline": "KTX 경부선 종착역이자 부산 여행의 첫 관문",
    "address": "부산광역시 동구 중앙대로 206 (초량동)",
    "lat": 35.115726,
    "lng": 129.039903,
    "transit": "KTX·ITX·무궁화 등 일반열차가 정차하는 부산역과 부산 도시철도 1호선 부산역이 연결됩니다. 부산역 앞에는 시내버스 정류장과 택시 승강장이 있고, 북항 방향으로는 부산항 국제여객터미널이 공중보행로로 이어집니다.",
    "parking": "부산역 선상 주차장(565면)과 북항 주차장(65면)이 있습니다. 기본 30분 1,500원, 추가 10분당 500원, 1일 최대 18,000원이며 철도 이용 시 30% 할인됩니다.",
    "hours": "역사 첫차~막차 운행 · KTX·일반열차 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1544-7788 (코레일 고객센터)",
    "homepage": "https://www.letskorail.com/",
    "summary": [
      "부산역은 서울에서 KTX로 약 2시간 20분이면 닿는 부산 여행의 관문입니다. 경부선 KTX가 종착하고 부산 도시철도 1호선이 연결되며, 1호선을 타면 서면·남포·동래 방면으로 갈 수 있습니다.",
      "역사 앞 광장에는 택시 승강장과 버스 정류장이 있고, 북항 재개발지구와 부산항 국제여객터미널이 걸어서 갈 수 있는 거리입니다. 원도심인 중구·동구와도 가깝습니다."
    ],
    "highlights": [
      "KTX 경부선 종착역",
      "부산 도시철도 1호선 환승",
      "부산역 선상 주차장 565면",
      "부산항 국제여객터미널 도보권"
    ],
    "nearby": "부산항 국제여객터미널, 국제시장, 자갈치시장, 용두산공원이 지하철·도보로 이어집니다.",
    "tips": "KTX 시간표·승차권은 코레일 앱에서 확인하세요. 주차장 입구는 역 뒤편·선상으로 이어져 있어 내비게이션에 ‘부산역 선상주차장’을 입력하는 것이 좋습니다.",
    "faq": [
      {
        "q": "부산역에서 해운대는 어떻게 가나요?",
        "a": "부산 도시철도 1호선 부산역에서 서면역으로 가서 2호선으로 환승해 해운대역에서 내리면 됩니다. 대략 40~50분 걸립니다."
      },
      {
        "q": "부산역 주차요금은 얼마인가요?",
        "a": "기본 30분 1,500원, 추가 10분당 500원, 1일 최대 18,000원이며 철도 이용 시 30% 할인이 됩니다."
      }
    ],
    "en": {
      "summary": "Busan Station is the KTX terminus in Dong-gu and the gateway to Busan, linked to Busan Metro Line 1 and a short walk from Busan Port International Passenger Terminal."
    },
    "source": "코레일·코레일네트웍스·부산항만공사 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/busan-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Korea-Busan Station, exterior to west-07.jpg’ (CC BY-SA 3.0, Steve46814)",
    "qrPng": "/hotspots/qr/busan-station.png",
    "qrSvg": "/hotspots/qr/busan-station.svg"
  },
  {
    "no": 5,
    "slug": "dongdaegu-station",
    "name": "동대구역",
    "nameEn": "Dongdaegu Station",
    "region": "대구 동구",
    "regionEn": "Dong-gu, Daegu",
    "regionGroup": "대구",
    "typeLabel": "KTX·철도역",
    "tagline": "KTX·SRT·일반열차가 모이는 경북·대구 교통 허브",
    "address": "대구광역시 동구 동대구로 550 (신암동)",
    "lat": 35.879046,
    "lng": 128.626827,
    "transit": "KTX·SRT·ITX·일반열차가 정차하며 대구 도시철도 1호선 동대구역과 연결됩니다. 대구 시내는 1호선으로 반월당·중앙로 방면으로 이동할 수 있습니다.",
    "parking": "동대구역 제1·제2주차장(코레일네트웍스)과 동대구역맞이 공영주차장이 있습니다. 주차요금과 면수는 현장 안내와 코레일네트웍스 공식 안내를 확인하세요.",
    "hours": "역사 첫차~막차 운행 · KTX·일반열차 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1544-7788 (코레일 고객센터)",
    "homepage": "https://www.letskorail.com/",
    "summary": [
      "동대구역은 KTX·SRT와 일반열차가 함께 정차하는 대구의 주요 철도역입니다. 서울에서 약 1시간 50분, 부산에서 약 50분이면 닿아 대구·경북 여행의 출발점으로 많이 이용됩니다.",
      "대구 도시철도 1호선 동대구역이 연결되고 역 앞에는 시내버스와 택시 승강장이 있습니다. 반월당·동성로·수성못 등 대구 시내 중심지로 이동하기 편합니다."
    ],
    "highlights": [
      "KTX·SRT·일반열차 정차",
      "대구 도시철도 1호선 환승",
      "서울까지 약 1시간 50분·부산까지 약 50분",
      "대구 시내 반월당·동성로 접근"
    ],
    "nearby": "동성로·반월당 상권, 경북대학교, 대구국제공항이 지하철·버스로 이어집니다.",
    "tips": "역사가 넓고 출구가 많아 도시철도 환승 통로를 따라가면 편합니다. 택시 승강장은 역 앞 광장에 있어 도착 시간대에 따라 대기가 길 수 있습니다.",
    "faq": [
      {
        "q": "동대구역에서 동성로는 어떻게 가나요?",
        "a": "대구 도시철도 1호선 동대구역에서 중앙로역까지 간 뒤 도보로 이동하거나 반월당역에서 2호선으로 환승하면 됩니다."
      },
      {
        "q": "동대구역 주차장은 어디에 있나요?",
        "a": "역사 주변에 코레일네트웍스 운영 주차장과 동대구역맞이 공영주차장이 있습니다. 요금·면수는 공식 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Dongdaegu Station is Daegu's main KTX and SRT stop with a transfer to Daegu Metro Line 1, about 1 hour 50 minutes from Seoul."
    },
    "source": "코레일·대구광역시 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/dongdaegu-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Dongdaegu front3.jpg’ (Public domain)",
    "qrPng": "/hotspots/qr/dongdaegu-station.png",
    "qrSvg": "/hotspots/qr/dongdaegu-station.svg"
  },
  {
    "no": 6,
    "slug": "gwangjusongjeong-station",
    "name": "광주송정역",
    "nameEn": "GwangjuSongjeong Station",
    "region": "전남광주 광산",
    "regionEn": "Gwangsan-gu, Gwangju",
    "regionGroup": "전남광주",
    "typeLabel": "KTX·철도역",
    "tagline": "KTX 호남선·광주 도시철도 1호선이 만나는 광주 서남부 철도역",
    "address": "전남광주통합특별시 광산구 상무대로 201 (송정동)",
    "lat": 35.137707,
    "lng": 126.79011,
    "transit": "KTX 호남선과 일반열차, 광주 도시철도 1호선 광주송정역이 연결됩니다. 광주공항과 가까워 공항 방면 버스·택시로 이동하기 편하고, 광주 도심(금남로·상무지구)은 도시철도 1호선으로 이어집니다.",
    "parking": "광주송정역 주차빌딩(상무대로 179)이 24시간 운영됩니다. 기본 30분 1,500원, 추가 10분당 500원, 1일 최대 15,000원이며 철도 이용 시 30% 할인됩니다.",
    "hours": "역사 첫차~막차 운행 · KTX·일반열차 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1544-7788 (코레일 고객센터)",
    "homepage": "https://www.letskorail.com/",
    "summary": [
      "광주송정역은 KTX 호남선이 정차하는 전남광주통합특별시의 관문 역입니다. 2026년 7월 1일 광주광역시와 전라남도가 통합되면서 주소가 ‘전남광주통합특별시 광산구’로 바뀌었습니다.",
      "광주 도시철도 1호선이 연결되어 상무지구·금남로·광주 시청 방면으로 이동할 수 있고, 광주공항도 가깝습니다. 송정동 상권과 광주송정역 주차빌딩이 함께 있습니다."
    ],
    "highlights": [
      "KTX 호남선 정차역",
      "광주 도시철도 1호선 환승",
      "광주공항으로 이동 편리",
      "주차빌딩 1,577면·24시간"
    ],
    "nearby": "송정동 상권, 광주공항, 광주 시내(상무지구·금남로)가 도시철도·버스로 이어집니다.",
    "tips": "도심까지 도시철도 1호선으로 30~40분 걸립니다. 주차빌딩은 철도 이용 시 30% 할인되므로 승차권과 함께 확인하세요.",
    "faq": [
      {
        "q": "광주송정역 주소가 바뀌었나요?",
        "a": "2026년 7월 1일 전남광주통합특별시 출범으로 주소가 전남광주통합특별시 광산구 상무대로 201로 표기됩니다."
      },
      {
        "q": "광주송정역 주차요금은 얼마인가요?",
        "a": "기본 30분 1,500원, 추가 10분당 500원, 1일 최대 15,000원이며 철도 이용 시 30% 할인됩니다."
      }
    ],
    "en": {
      "summary": "GwangjuSongjeong Station is the KTX Honam line stop for the Gwangju area, linked to Gwangju Metro Line 1 and close to Gwangju Airport."
    },
    "source": "코레일·광주광역시·코레일네트웍스 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/gwangjusongjeong-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Korail-Gwangju-songjeong-station-building-20190521-125416.jpg’ (CC BY-SA 4.0, LERK)",
    "qrPng": "/hotspots/qr/gwangjusongjeong-station.png",
    "qrSvg": "/hotspots/qr/gwangjusongjeong-station.svg"
  },
  {
    "no": 7,
    "slug": "daejeon-station",
    "name": "대전역",
    "nameEn": "Daejeon Station",
    "region": "대전 동구",
    "regionEn": "Dong-gu, Daejeon",
    "regionGroup": "대전",
    "typeLabel": "KTX·철도역",
    "tagline": "KTX·일반열차와 대전 도시철도 1호선이 만나는 충청권 철도 관문",
    "address": "대전광역시 동구 중앙로 215 (정동)",
    "lat": 36.331352,
    "lng": 127.433365,
    "transit": "KTX 경부선·호남선과 ITX·무궁화 등 일반열차가 정차하고 대전 도시철도 1호선 대전역이 연결됩니다. 역 앞에는 시내버스와 택시 승강장이 있으며, 대전복합터미널 방면 버스도 이용할 수 있습니다.",
    "parking": "대전역 선상 주차장(353면), 서광장1·2 주차장, 동광장2 주차장이 코레일네트웍스에서 운영됩니다. 기본 30분 1,200원, 추가 10분당 300원, 1일 최대 15,000원입니다.",
    "hours": "역사 첫차~막차 운행 · KTX·일반열차 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1544-7788 (코레일 고객센터)",
    "homepage": "https://www.letskorail.com/",
    "summary": [
      "대전역은 KTX 경부선·호남선이 함께 지나가는 충청권의 철도 교차점입니다. 서울에서 약 1시간, 부산에서 약 1시간 30분이면 닿아 대전 여행과 환승의 거점으로 이용됩니다.",
      "대전 도시철도 1호선이 연결되어 대전 시청·유성온천·엑스포과학공원 방면으로 이동할 수 있습니다. 역 주변은 성심당 본점이 있는 은행동·중앙동 상권과 가깝습니다."
    ],
    "highlights": [
      "KTX 경부선·호남선 정차",
      "대전 도시철도 1호선 환승",
      "선상 주차장 353면·1일 15,000원",
      "은행동·성심당 상권 도보권"
    ],
    "nearby": "은행동 상권(성심당 본점), 대전시청, 유성온천, 엑스포과학공원이 도시철도·버스로 이어집니다.",
    "tips": "대전역은 동광장과 서광장이 역사 반대편에 있으니 만나는 곳을 정할 때 확인하세요. 성심당은 대기 줄이 길어 시간 여유를 두는 것이 좋습니다.",
    "faq": [
      {
        "q": "대전역 주차요금은 얼마인가요?",
        "a": "기본 30분 1,200원, 추가 10분당 300원, 1일 최대 15,000원입니다."
      },
      {
        "q": "대전역에서 유성온천은 어떻게 가나요?",
        "a": "대전 도시철도 1호선 대전역에서 유성온천역까지 약 30분 걸립니다."
      }
    ],
    "en": {
      "summary": "Daejeon Station is the central rail junction where KTX Gyeongbu and Honam lines meet Daejeon Metro Line 1, close to Eunhaeng-dong and Seongsimdang."
    },
    "source": "코레일·코레일네트웍스 공식 안내, 2026-12-21 확인",
    "typeGroup": "철도역",
    "cover": "/hotspots/img/hubs/daejeon-station.jpg",
    "imageCredit": "위키미디어 공용 ‘Q20919 Daejeon Station A01.jpg’ (CC BY-SA 3.0, *Youngjin)",
    "qrPng": "/hotspots/qr/daejeon-station.png",
    "qrSvg": "/hotspots/qr/daejeon-station.svg"
  },
  {
    "no": 8,
    "slug": "incheon-airport-t1",
    "name": "인천국제공항 제1여객터미널",
    "nameEn": "Incheon Airport Terminal 1",
    "region": "인천 영종",
    "regionEn": "Yeongjong-gu, Incheon",
    "regionGroup": "인천",
    "typeLabel": "공항",
    "tagline": "인천국제공항의 메인 터미널, 공항철도와 리무진 버스가 연결",
    "address": "인천광역시 영종구 공항로 272 (운서동)",
    "lat": 37.449571,
    "lng": 126.452119,
    "transit": "공항철도(AREX) 인천공항1터미널역이 터미널과 연결됩니다. 서울·수도권 각지에서 출발하는 리무진 공항버스와 시내버스가 운행하고, 제2여객터미널과는 공항철도(약 6분)나 무료 셔틀버스로 이동합니다.",
    "parking": "제1여객터미널 단기주차장·장기주차장·예약주차장이 터미널별로 따로 운영됩니다. 1일 이상 주차는 장기주차장과 순환버스를 이용하는 것이 좋고, 요금·운영은 인천국제공항 공식 안내를 확인하세요.",
    "hours": "24시간 (항공편 시간표에 따라 다름)",
    "closed": "연중무휴",
    "phone": "1577-2600 (인천공항 고객센터)",
    "homepage": "https://www.airport.kr/",
    "summary": [
      "인천국제공항 제1여객터미널은 다수 항공사가 이용하는 공항의 메인 터미널입니다. 출국장과 입국장, 면세점·식당·라운지가 한 건물에 모여 있습니다.",
      "공항철도 인천공항1터미널역이 지하로 연결되어 서울역·홍대입구·김포공항으로 바로 갈 수 있고, 리무진 버스와 택시 승강장도 있습니다. 제2여객터미널과는 공항철도로 약 6분 거리입니다."
    ],
    "highlights": [
      "공항철도 인천공항1터미널역 직결",
      "서울·수도권 리무진 공항버스",
      "단기·장기·예약 주차장 운영",
      "제2터미널까지 공항철도 약 6분"
    ],
    "nearby": "제2여객터미널(공항철도 약 6분), 영종도 해변, 파라다이스시티 등 복합리조트가 가깝습니다.",
    "tips": "출국 수속과 보안 검색 시간을 넉넉히 잡으세요. 터미널별로 항공사가 다르니 탑승권에 적힌 터미널을 먼저 확인하는 것이 좋습니다.",
    "faq": [
      {
        "q": "제1여객터미널과 제2여객터미널은 어떻게 이동하나요?",
        "a": "공항철도로 약 6분 걸리며, 무료 공항 셔틀버스도 운행합니다."
      },
      {
        "q": "인천공항 주차요금은 얼마인가요?",
        "a": "터미널별 단기·장기·예약 주차장 요금이 다릅니다. 인천국제공항 공식 주차 안내를 확인하세요."
      },
      {
        "q": "공항철도로 서울역까지 갈 수 있나요?",
        "a": "네. 인천공항1터미널역에서 서울역까지 직통열차와 일반열차가 운행합니다. 시간·요금은 공항철도 공식 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Incheon Airport Terminal 1 is the main terminal at Seoul's international gateway, directly connected to the AREX airport railway station and limousine buses."
    },
    "source": "인천국제공항공사·공항철도 공식 안내, 2026-12-21 확인",
    "typeGroup": "공항",
    "cover": "/hotspots/img/hubs/incheon-airport-t1.jpg",
    "imageCredit": "위키미디어 공용 ‘20260909 인천공항 제1터미널.jpg’ (CC BY 4.0, Twotwo2019)",
    "qrPng": "/hotspots/qr/incheon-airport-t1.png",
    "qrSvg": "/hotspots/qr/incheon-airport-t1.svg"
  },
  {
    "no": 9,
    "slug": "incheon-airport-t2",
    "name": "인천국제공항 제2여객터미널",
    "nameEn": "Incheon Airport Terminal 2",
    "region": "인천 영종",
    "regionEn": "Yeongjong-gu, Incheon",
    "regionGroup": "인천",
    "typeLabel": "공항",
    "tagline": "공항철도가 직결되고 제1터미널과 약 6분 거리인 인천공항 동편 터미널",
    "address": "인천광역시 영종구 제2터미널대로 446 (운서동)",
    "lat": 37.468044,
    "lng": 126.434865,
    "transit": "공항철도(AREX) 인천공항2터미널역이 터미널 지하와 연결됩니다. 서울·수도권 리무진 버스와 시내버스가 운행하고, 제1여객터미널과는 공항철도로 약 6분 또는 무료 셔틀버스로 이동합니다.",
    "parking": "제2여객터미널 단기주차장·장기주차장·예약주차장이 따로 운영됩니다. 단기주차장은 승용차 전용(높이 2.1m 이하)이며, 장기주차장과 터미널 사이는 순환버스(약 5~16분 간격, 약 15분 소요)가 운행합니다. 문의 032-741-0260(주차상황실).",
    "hours": "24시간 (항공편 시간표에 따라 다름)",
    "closed": "연중무휴",
    "phone": "1577-2600 (인천공항 고객센터)",
    "homepage": "https://www.airport.kr/",
    "summary": [
      "인천국제공항 제2여객터미널은 인천공항 동편에 자리한 여객 터미널입니다. 2018년 1월 문을 열었고, 출국장·입국장·면세점·환승 편의시설이 한 동에 모여 있습니다.",
      "공항철도 인천공항2터미널역이 터미널과 바로 이어져 서울역까지 갈 수 있고, 서울·수도권 각지에서 출발하는 리무진 버스도 운행합니다. 제1여객터미널과는 공항철도로 약 6분입니다."
    ],
    "highlights": [
      "공항철도 인천공항2터미널역 직결",
      "제1터미널까지 공항철도 약 6분",
      "단기·장기·예약 주차장 운영",
      "24시간 출입국·환승 시설"
    ],
    "nearby": "제1여객터미널, 영종도 용유도 해변, 파라다이스시티가 인근에 있습니다.",
    "tips": "터미널 간 이동이 필요하면 공항철도가 가장 빠릅니다. 장기주차장은 터미널과 떨어져 있어 순환버스 승차장을 확인하세요.",
    "faq": [
      {
        "q": "제2여객터미널에서 서울역까지 어떻게 가나요?",
        "a": "공항철도 인천공항2터미널역에서 서울역까지 직통·일반 열차를 이용할 수 있습니다. 운행 시간과 요금은 공항철도 공식 안내를 확인하세요."
      },
      {
        "q": "제2여객터미널 주차요금은 얼마인가요?",
        "a": "단기·장기·예약 주차장 요금이 서로 다릅니다. 인천국제공항 공식 주차 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Incheon Airport Terminal 2 is the eastern terminal of Seoul's airport, directly linked to the AREX station and about six minutes by train from Terminal 1."
    },
    "source": "인천국제공항공사·공항철도 공식 안내, 2026-12-21 확인",
    "typeGroup": "공항",
    "cover": "/hotspots/img/hubs/incheon-airport-t2.jpg",
    "imageCredit": "위키미디어 공용 ‘20260909 인천공항 제2여객터미널.jpg’ (CC BY 4.0, Twotwo2019)",
    "qrPng": "/hotspots/qr/incheon-airport-t2.png",
    "qrSvg": "/hotspots/qr/incheon-airport-t2.svg"
  },
  {
    "no": 10,
    "slug": "seoul-express-bus-terminal",
    "name": "서울고속버스터미널",
    "nameEn": "Seoul Express Bus Terminal",
    "region": "서울 서초",
    "regionEn": "Seocho-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "고속버스터미널",
    "tagline": "경부·영동 고속버스가 모이는 강남 대표 버스터미널",
    "address": "서울특별시 서초구 신반포로 194 (반포동)",
    "lat": 37.506143,
    "lng": 127.007727,
    "transit": "지하철 3·7·9호선 고속터미널역과 지하로 바로 연결됩니다. 서울고속버스터미널(경부선)과 센트럴시티(호남선) 터미널이 붙어 있어 타는 곳에 따라 건물을 확인해야 합니다.",
    "parking": "경부선 3층 데크 주차장과 광장 주차장이 있습니다. 기본 15분당 1,500원(1시간 6,000원), 1일 상한제는 폐지되었고 주차요금은 신용카드로만 결제됩니다.",
    "hours": "첫차~막차 운행 · 노선별 시간표에 따라 다름",
    "closed": "연중무휴",
    "phone": "1688-4700 (서울고속버스터미널)",
    "homepage": "https://www.exterminal.co.kr/",
    "summary": [
      "서울고속버스터미널은 경부선·영동선 고속버스가 출발하는 강남의 대표 버스터미널입니다. 1층 대합실·매표소·승차홈과 식당가, 지하상가가 이어져 있고 옆 건물인 센트럴시티에서는 호남선 버스가 출발합니다.",
      "지하철 3·7·9호선 고속터미널역과 지하 통로로 연결되어 서울 곳곳으로 이동하기 편합니다. 주변에는 신세계백화점 강남점과 반포 지하상가가 있어 장을 보기에도 좋습니다."
    ],
    "highlights": [
      "경부·영동 고속버스 출발",
      "3·7·9호선 고속터미널역 직결",
      "본관 대합실·매표소·승차홈",
      "신세계백화점 강남점·지하상가 인접"
    ],
    "nearby": "신세계백화점 강남점, 서울성모병원, 반포한강공원이 가깝습니다.",
    "tips": "경부선(서울고속버스터미널)과 호남선(센트럴시티) 터미널이 따로 있으니 승차권에 적힌 터미널을 확인하세요. 주차요금은 카드로만 결제됩니다.",
    "faq": [
      {
        "q": "서울고속버스터미널 주차요금은 얼마인가요?",
        "a": "기본 15분당 1,500원(1시간 6,000원)이며 1일 상한제는 폐지되었습니다. 결제는 신용카드만 가능합니다."
      },
      {
        "q": "지하철로 어떻게 가나요?",
        "a": "지하철 3·7·9호선 고속터미널역에서 지하 통로로 바로 연결됩니다."
      }
    ],
    "en": {
      "summary": "Seoul Express Bus Terminal in Seocho serves Gyeongbu and Yeongdong bus routes and connects directly underground to Express Bus Terminal Station on Lines 3, 7 and 9."
    },
    "source": "서울고속버스터미널 공식 홈페이지, 2026-12-21 확인",
    "typeGroup": "버스터미널",
    "cover": "/hotspots/img/hubs/seoul-express-bus-terminal.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoul Express Bus Terminal, Seoul.jpg’ (KOGL Type 1, Korea Tourism Organization, Lee Bumsu)",
    "qrPng": "/hotspots/qr/seoul-express-bus-terminal.png",
    "qrSvg": "/hotspots/qr/seoul-express-bus-terminal.svg"
  },
  {
    "no": 11,
    "slug": "busan-port-terminal",
    "name": "부산항 국제여객터미널",
    "nameEn": "Busan Port International Passenger Terminal",
    "region": "부산 동구",
    "regionEn": "Dong-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "항만·크루즈",
    "tagline": "국제 여객선과 크루즈가 드나드는 부산 북항의 관문 터미널",
    "address": "부산광역시 동구 충장대로 206 (초량동)",
    "lat": 35.117439,
    "lng": 129.048962,
    "transit": "부산 도시철도 1호선 부산역(9·10번 출입구)에서 공중보행로를 따라 도보 약 5~10분(약 1km)이면 닿습니다. 시내버스와 택시도 터미널 앞으로 들어옵니다.",
    "parking": "지하 실내주차장(A·B)과 야외주차장(E)이 있으며 승용차 기준 최초 10분 무료, 11~30분 1,000원, 초과 10분당 500원, 일주차 10,000원입니다. 당일 승선권 소지자·장애인·국가유공자·경차·친환경차 할인이 있습니다(주차상황실 051-400-1252).",
    "hours": "여객선·크루즈 운항 일정에 따라 다름",
    "closed": "연중무휴(운항 일정에 따라 다름)",
    "phone": "051-400-1200 (고객지원센터)",
    "homepage": "https://www.busanpa.com/",
    "summary": [
      "부산항 국제여객터미널은 부산 북항 재개발지구 안에 2015년 문을 연 국제 여객 터미널입니다. 일본 후쿠오카·대마도·오사카 등으로 가는 국제 여객선과 크루즈선이 이용합니다.",
      "5층 건물에 출국장·입국장·선사 매표소·컨벤션센터가 함께 있어 출국 수속과 탑승 대기가 편리하고, 부산역과는 공중보행로로 이어져 걸어서 갈 수 있습니다."
    ],
    "highlights": [
      "국제 여객선·크루즈 출입항",
      "부산역에서 공중보행로 도보 5~10분",
      "실내주차장·야외주차장 운영",
      "출국장·입국장·컨벤션센터가 한 건물"
    ],
    "nearby": "부산역, 북항 친수공원, 부산항대교, 국제시장·자갈치시장이 가깝습니다.",
    "tips": "국제 여객선은 출국 수속시간이 있어 출항 1시간 30분~2시간 전에 도착하는 것이 좋습니다. 크루즈 접안 위치는 선사·항만 안내로 미리 확인하세요.",
    "faq": [
      {
        "q": "부산항 국제여객터미널 주차요금은 얼마인가요?",
        "a": "승용차 기준 최초 10분 무료, 11~30분 1,000원, 초과 10분당 500원, 일주차 10,000원입니다."
      },
      {
        "q": "부산역에서 터미널까지 걸어갈 수 있나요?",
        "a": "부산역 9·10번 출입구에서 공중보행로를 따라 약 1km, 도보 5~10분 걸립니다."
      }
    ],
    "en": {
      "summary": "Busan Port International Passenger Terminal in the North Port serves international ferries and cruise ships, about a 5–10 minute walk from Busan Station via the elevated walkway."
    },
    "source": "부산항만공사 부산항여객터미널 공식 안내, 2026-12-21 확인",
    "typeGroup": "항만·크루즈",
    "cover": "/hotspots/img/hubs/busan-port-terminal.jpg",
    "imageCredit": "위키미디어 공용 ‘Busan Port International Passenger Terminal in 2018.jpg’ (Attribution, Garam)",
    "qrPng": "/hotspots/qr/busan-port-terminal.png",
    "qrSvg": "/hotspots/qr/busan-port-terminal.svg"
  },
  {
    "no": 12,
    "slug": "incheon-port-terminal",
    "name": "인천항 국제여객·크루즈터미널",
    "nameEn": "Incheon Port International Passenger & Cruise Terminal",
    "region": "인천 연수",
    "regionEn": "Yeonsu-gu, Incheon",
    "regionGroup": "인천",
    "typeLabel": "항만·크루즈",
    "tagline": "송도 신항의 국제여객터미널과 22만 5천 톤급 크루즈가 접안하는 크루즈터미널",
    "address": "인천광역시 연수구 국제항만대로326번길 57 (송도동) · 크루즈터미널: 인천광역시 연수구 국제항만대로 438",
    "lat": 37.422542,
    "lng": 126.604583,
    "transit": "인천 도시철도 1호선 송도달빛축제공원역에서 국제여객터미널까지 택시 약 10분(약 3.6km), 크루즈터미널까지 택시 약 10분 거리입니다. 1호선 동인천역에서도 택시로 약 25~30분 걸립니다. 송도IC·인천항 고가교 방면 자가용 진입로가 안내되어 있습니다.",
    "parking": "터미널 부설 주차장이 운영됩니다. 요금·운영시간은 인천항만공사·인천항시설관리센터 공식 안내를 확인하세요.",
    "hours": "여객선·크루즈 운항 일정에 따라 다름",
    "closed": "연중무휴(운항 일정에 따라 다름)",
    "phone": "032-570-6114 (국제여객터미널) · 032-570-6180 (크루즈터미널)",
    "homepage": "https://www.icpa.or.kr/",
    "summary": [
      "인천항 국제여객터미널은 2020년 6월 문을 연 인천 송도 신항의 국제 여객 터미널입니다. 중국·일본 등으로 가는 국제 여객선이 이용하며 연면적 약 6.7만㎡ 규모의 5층 건물입니다.",
      "인천항 크루즈터미널은 2019년 4월 문을 연 국내 최대 규모의 크루즈 전용 터미널로, 안벽 길이 430m·수심 12m로 22만 5천 톤급 크루즈가 접안할 수 있습니다. 다만 크루즈선에 따라 내항(제1·제3부두)에 접안해 승하선 위치가 달라지니 출항 전 확인이 필요합니다."
    ],
    "highlights": [
      "2020년 개항한 송도 신항 국제여객터미널",
      "2019년 개장 크루즈 전용 터미널",
      "22만 5천 톤급 크루즈 접안(안벽 430m)",
      "인천1호선 송도달빛축제공원역에서 택시 약 10분"
    ],
    "nearby": "송도 센트럴파크, 인천대교, 송도 국제업무지구가 가까워 배편을 기다리며 둘러보기 좋습니다.",
    "tips": "선박에 따라 크루즈터미널과 내항(제1·제3부두) 접안 위치가 다르니 반드시 출항 전에 승하선 위치를 확인하세요. 대중교통이 드물어 택시 이용이 편합니다.",
    "faq": [
      {
        "q": "인천항 크루즈터미널과 국제여객터미널은 같은 곳인가요?",
        "a": "아니요. 국제여객터미널은 국제 여객선용(연수구 국제항만대로326번길 57), 크루즈터미널은 크루즈 전용(연수구 국제항만대로 438)으로 서로 다른 시설입니다."
      },
      {
        "q": "대중교통으로 어떻게 가나요?",
        "a": "인천 도시철도 1호선 송도달빛축제공원역에서 택시로 약 10분 걸립니다."
      }
    ],
    "en": {
      "summary": "Incheon Port International Passenger Terminal (opened 2020) and the cruise terminal (opened 2019, berths up to 225,000-ton ships) sit in the Songdo new port area of Yeonsu-gu, Incheon."
    },
    "source": "인천항만공사·인천항시설관리센터·인천광역시 공식 안내, 2026-12-21 확인",
    "typeGroup": "항만·크루즈",
    "cover": "/hotspots/img/hubs/incheon-port-terminal.jpg",
    "imageCredit": "위키미디어 공용 ‘인천항 갑문.jpg’ (KOGL Type 1, 인천 중구청)",
    "qrPng": "/hotspots/qr/incheon-port-terminal.png",
    "qrSvg": "/hotspots/qr/incheon-port-terminal.svg"
  }
];

export function hubBySlug(slug: string): PlaceGuide | undefined {
  return hubGuides.find((guide) => guide.slug === slug);
}

export function hubPath(slug: string): string {
  return `/hubs/${slug}/`;
}

export function hubPathEn(slug: string): string {
  return `/en/hubs/${slug}/`;
}
