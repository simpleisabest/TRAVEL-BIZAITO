/**
 * 전국 대표 전통시장·야시장 가이드 (12곳).
 *
 * - 위치·주소·교통·주차·운영시간·문의·홈페이지는 운영기관·지자체·공공 관광 안내를 2026-12-21 확인해 정리했습니다.
 * - 변동 가능한 운영시간·휴무·요금은 점포/일정에 따라 다르며, 방문 전 공식 안내를 확인해야 합니다.
 * - 확인되지 않은 항목은 지어내지 않고 "공식 안내 확인"으로 적습니다.
 */
import type { PlaceGuide } from "@/data/place-guide";

export const marketGuides: readonly PlaceGuide[] = [
  {
    "no": 1,
    "slug": "gwangjang-market",
    "name": "광장시장",
    "nameEn": "Gwangjang Market",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "regionGroup": "서울",
    "typeLabel": "전통시장·먹자골목",
    "tagline": "1905년 개설, 100년 넘은 서울 대표 재래시장이자 먹자골목",
    "address": "서울특별시 종로구 창경궁로 88 (예지동)",
    "lat": 37.57029,
    "lng": 126.998743,
    "transit": "지하철 1호선 종로5가역 8번 출구에서 도보 약 1분, 2·5호선 을지로4가역 4번 출구에서 약 100m입니다. 시장 입구가 여러 곳이니 가려는 골목(먹자골목·구제상가 등)에 가까운 출구를 확인하세요.",
    "parking": "시장 전용 주차장은 없어 종로4가 종묘 공영주차장을 이용합니다. 주말·낮에는 만차가 잦아 대중교통이 편합니다.",
    "hours": "시장 09:00~18:00 · 먹자골목 09:00~23:00 · 구제상가 10:00~19:00 (점포별 상이)",
    "closed": "시장·구제상가 일요일 휴무 · 먹자골목 연중무휴",
    "phone": "02-2267-0291",
    "homepage": "http://www.kwangjangmarket.co.kr/",
    "summary": [
      "광장시장은 1905년 개설된 대한민국 최초의 상설시장으로, 서울 종로구 예지동·종로4가 일대에 자리합니다. 100년이 넘는 역사를 가진 만큼 원단·한복·구제 의류 상가와 빈대떡·육회·마약김밥으로 알려진 먹자골목이 함께 어우러집니다.",
      "시장과 구제상가는 일요일에 쉬고 먹자골목은 연중무휴로 운영됩니다. 종로5가역·을지로4가역에서 도보권이라 종묘·DDP·세운상가와 함께 묶어 걷기 좋습니다."
    ],
    "highlights": [
      "빈대떡·육회·마약김밥 등 먹자골목",
      "1905년 개설, 서울 최초 상설시장",
      "원단·한복·구제 의류 상가",
      "종로5가역·을지로4가역 도보권"
    ],
    "nearby": "종묘, 세운상가, 동대문디자인플라자(DDP)가 가까워 함께 둘러보기 좋습니다.",
    "tips": "점포별 결제 방식과 영업시간이 다를 수 있어 소액 현금을 준비하면 편합니다. 점심·저녁 시간대 먹자골목은 자리를 잡기 어렵습니다.",
    "faq": [
      {
        "q": "광장시장은 언제 쉬나요?",
        "a": "시장과 구제상가는 일요일에 휴무이고 먹자골목은 연중무휴로 운영됩니다. 점포별로 다를 수 있어 방문 전 공식 안내를 확인하세요."
      },
      {
        "q": "지하철로 어떻게 가나요?",
        "a": "1호선 종로5가역 8번 출구에서 도보 약 1분, 2·5호선 을지로4가역 4번 출구에서 약 100m입니다."
      },
      {
        "q": "주차는 어디에 하나요?",
        "a": "전용 주차장은 없어 종로4가 종묘 공영주차장을 이용합니다. 주말 낮에는 혼잡하니 대중교통을 권장합니다."
      }
    ],
    "en": {
      "summary": "Gwangjang Market is Seoul's oldest permanent market (opened 1905), known for its bindaetteok, yukhoe and gimbap food alley plus fabric and vintage clothing arcades. Jongno 5-ga Station Exit 8 is about a 1-minute walk."
    },
    "source": "광장시장 공식 홈페이지·서울관광재단 비짓서울 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/gwangjang-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Gwangjang Market, Seoul 01.jpg’ (CC0, Bgag)",
    "qrPng": "/hotspots/qr/gwangjang-market.png",
    "qrSvg": "/hotspots/qr/gwangjang-market.svg",
    "typeGroup": "전통시장"
  },
  {
    "no": 2,
    "slug": "namdaemun-market",
    "name": "남대문시장",
    "nameEn": "Namdaemun Market",
    "region": "서울 중구",
    "regionEn": "Jung-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "전통시장",
    "tagline": "600년 역사, 숭례문 옆 서울 대표 종합 재래시장",
    "address": "서울특별시 중구 남대문시장4길 21 (남창동)",
    "lat": 37.55817,
    "lng": 126.97763,
    "transit": "지하철 4호선 회현(남대문시장)역 5·6·7번 출구에서 도보 약 5분입니다. 서울역과 시내 주요 버스 노선, 공항버스 605-1번도 시장 인근을 지납니다.",
    "parking": "1번 게이트 숭례문수입상가동, 8번 게이트 남정빌딩, 5번 게이트 입구, 7번 게이트 연세주차장 등 시장 곳곳에 주차장이 있습니다(유료). 주말 낮에는 혼잡합니다.",
    "hours": "업종·상가별 영업시간이 다릅니다(일부 상가는 00:00~23:00 안내).",
    "closed": "상가별 상이(일요일 휴무 상가 다수)",
    "phone": "02-753-2805",
    "homepage": "https://www.namdaemunmarket.co.kr/",
    "summary": [
      "남대문시장은 숭례문 동쪽에 자리한 서울의 대표 종합 재래시장입니다. 의류·액세서리·잡화·수입 상가 등 1만여 개 점포가 모여 있고, 식당가와 먹자골목도 함께 있어 장보기와 구경을 한 번에 할 수 있습니다.",
      "4호선 회현역에서 도보 5분이면 도착하고, 명동·서울역·남산 방면과 이어집니다. 외국인 전용 커뮤니티 라운지 등 방문객을 위한 안내 시설도 운영됩니다."
    ],
    "highlights": [
      "의류·잡화·액세서리·수입 상가",
      "4호선 회현역 도보 5분",
      "식당가·먹자골목",
      "숭례문·명동·서울역과 도보권"
    ],
    "nearby": "숭례문, 명동, 남산 케이블카, 서울역이 가깝습니다.",
    "tips": "일부 상가는 일요일에 문을 닫으니 상가별 영업시간을 확인하세요. 외국인 커뮤니티 라운지는 2번 게이트 골목(기업은행 옆) 동우빌딩 3층에 있습니다.",
    "faq": [
      {
        "q": "남대문시장은 일요일에 문을 열나요?",
        "a": "일요일에 쉬는 상가가 많습니다. 상가별 영업시간이 다르므로 방문하려는 상가를 먼저 확인하세요."
      },
      {
        "q": "가까운 지하철역은 어디인가요?",
        "a": "4호선 회현(남대문시장)역 5·6·7번 출구에서 도보 약 5분입니다."
      }
    ],
    "en": {
      "summary": "Namdaemun Market is Seoul's sprawling traditional market beside Sungnyemun Gate, with around 10,000 shops selling clothing, accessories, imported goods and street food. Hoehyeon Station (Line 4) is a 5-minute walk."
    },
    "source": "남대문시장 공식 홈페이지·비짓서울 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/namdaemun-market.jpg",
    "imageCredit": "위키미디어 공용 ‘남대문시장 거리모습.jpg’ (CC0, Bykim2012)",
    "qrPng": "/hotspots/qr/namdaemun-market.png",
    "qrSvg": "/hotspots/qr/namdaemun-market.svg",
    "typeGroup": "전통시장"
  },
  {
    "no": 3,
    "slug": "tongin-market",
    "name": "통인시장",
    "nameEn": "Tongin Market",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "regionGroup": "서울",
    "typeLabel": "전통시장·엽전도시락",
    "tagline": "엽전 도시락으로 유명한 서촌 골목형 전통시장",
    "address": "서울특별시 종로구 자하문로15길 18 (통인동)",
    "lat": 37.580755,
    "lng": 126.969996,
    "transit": "지하철 3호선 경복궁역 2번 출구에서 도보 약 5~10분입니다. '통인시장·종로구보건소' 버스 정류장은 도보 약 2분 거리입니다.",
    "parking": "시장 전용 주차장은 없습니다. 인근 신교공영주차장(유료)을 이용하거나 대중교통을 권장합니다.",
    "hours": "시장 07:00~21:00(점포별 상이) · 엽전 판매 평일 11:00~15:00, 주말·공휴일 11:00~16:00",
    "closed": "엽전도시락 카페 매주 월요일·매달 셋째 주 일요일 휴무 안내 · 시장 점포별 상이",
    "phone": "02-120 (서울 다산콜센터)",
    "homepage": "https://www.instagram.com/tongin_official/",
    "summary": [
      "통인시장은 1941년 조성된 공설시장을 모태로 한 서울 종로구 통인동의 골목형 전통시장입니다. 약 80개 점포가 기름떡볶이·떡갈비·닭강정 등 먹거리와 생활용품을 팔고, 2012년부터 엽전을 손에 쥐고 시장 음식을 골라 담는 '엽전도시락'으로 널리 알려졌습니다.",
      "엽전은 엽전도시락 카페(고객만족센터 2층)에서 1개 500원에 구입할 수 있고, 도시락 카페 안에 자리와 전자레인지가 마련되어 있습니다. 경복궁역 2번 출구에서 서촌 골목을 따라 올라오면 도착합니다."
    ],
    "highlights": [
      "엽전 500원 단위, 골라 담는 엽전도시락",
      "기름떡볶이·떡갈비·닭강정 등",
      "서촌 골목과 고객만족센터 2층 도시락 카페",
      "경복궁·청와대·서촌과 이어지는 동선"
    ],
    "nearby": "경복궁, 서촌 한옥마을, 청와대 사랑채, 광화문광장이 가깝습니다.",
    "tips": "엽전 판매 시간과 휴무는 바뀔 수 있으니 방문 전 확인하세요. 시장 전용 주차장이 없어 대중교통이 편합니다.",
    "faq": [
      {
        "q": "엽전도시락은 어떻게 이용하나요?",
        "a": "엽전도시락 카페에서 엽전을 구입한 뒤 시장 안 가맹점에서 음식을 골라 도시락에 담아 카페에서 먹는 방식입니다. 엽전은 1개 500원입니다."
      },
      {
        "q": "통인시장은 언제 쉬나요?",
        "a": "시장 점포마다 다르고, 엽전도시락 카페는 매주 월요일과 매달 셋째 주 일요일 휴무 안내가 있습니다. 방문 전 공식 안내를 확인하세요."
      }
    ],
    "en": {
      "summary": "Tongin Market in Seochon is known for its 'yeopjeon dosirak' — buying brass-coin tokens (500 won each) and filling a lunch box from market stalls. Gyeongbokgung Station Exit 2 is a 5-10 minute walk."
    },
    "source": "비짓서울·한국관광공사 열린관광 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/tongin-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Korea Tongin Market 01 (12920987714).jpg’ (CC BY-SA 2.0, Republic of Korea from Seoul, Republic of Korea)",
    "qrPng": "/hotspots/qr/tongin-market.png",
    "qrSvg": "/hotspots/qr/tongin-market.svg",
    "typeGroup": "전통시장"
  },
  {
    "no": 4,
    "slug": "mangwon-market",
    "name": "망원시장",
    "nameEn": "Mangwon Market",
    "region": "서울 마포",
    "regionEn": "Mapo, Seoul",
    "regionGroup": "서울",
    "typeLabel": "전통시장",
    "tagline": "망원역 도보 5분, 동네 장보기와 먹거리 시장",
    "address": "서울특별시 마포구 포은로6길 27 (망원동)",
    "lat": 37.556621,
    "lng": 126.90605,
    "transit": "지하철 6호선 망원역 2번 출구에서 도보 약 5분(약 350m)입니다.",
    "parking": "시장 바로 옆 망원1-2 공영주차장(포은로6길 10)을 이용합니다. 24시간 운영, 5분당 300원입니다. 시장 노상 공영주차장은 10:00~20:00 유료·월요일 휴무 안내가 있습니다.",
    "hours": "10:00~21:00 (점포별 상이)",
    "closed": "점포별 상이(연중무휴 안내)",
    "phone": "02-335-3591",
    "homepage": "http://www.mangwonmarket.com/",
    "summary": [
      "망원시장은 서울 마포구 망원동의 대표 전통시장으로, 6호선 망원역 2번 출구에서 도보 5분 거리에 있습니다. 신선한 채소·과일·수산물과 칼국수·만두·닭강정 같은 서민 먹거리를 함께 만날 수 있어 동네 주민과 여행객 모두에게 인기가 많습니다.",
      "시장 입구 바로 옆에 망원1-2 공영주차장이 있어 차로 오기에도 비교적 편리하고, 망원한강공원·망리단길(카페 골목)과 이어지는 산책 코스로 이어집니다."
    ],
    "highlights": [
      "칼국수·만두·닭강정 등 먹거리",
      "망원역 2번 출구 도보 5분",
      "망원1-2 공영주차장 인접",
      "망원한강공원·망리단길 산책"
    ],
    "nearby": "망원한강공원, 망리단길, 망원역 상권이 도보권입니다.",
    "tips": "영업시간과 휴무는 점포마다 다릅니다. 주말 오후에는 시장 골목이 매우 붐빕니다.",
    "faq": [
      {
        "q": "망원시장은 어떻게 가나요?",
        "a": "지하철 6호선 망원역 2번 출구에서 도보 약 5분(약 350m)입니다."
      },
      {
        "q": "주차할 수 있나요?",
        "a": "시장 바로 옆 망원1-2 공영주차장을 이용할 수 있습니다. 24시간 운영, 5분당 300원입니다."
      }
    ],
    "en": {
      "summary": "Mangwon Market is a neighborhood market five minutes from Mangwon Station (Line 6), with fresh produce and popular snacks like kalguksu, dumplings and fried chicken. The Mangwon 1-2 public parking lot is next door."
    },
    "source": "망원시장 공식 홈페이지·비짓서울 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/mangwon-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Mercado Mangwon en Seúl.jpg’ (CC0, Enamoradadecorea)",
    "qrPng": "/hotspots/qr/mangwon-market.png",
    "qrSvg": "/hotspots/qr/mangwon-market.svg",
    "typeGroup": "전통시장"
  },
  {
    "no": 5,
    "slug": "jagalchi-market",
    "name": "부산 자갈치시장",
    "nameEn": "Jagalchi Market",
    "region": "부산 중구",
    "regionEn": "Jung-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "수산시장",
    "tagline": "부산을 대표하는 국내 최대 수산물 시장",
    "address": "부산광역시 중구 자갈치해안로 52 (남포동4가)",
    "lat": 35.095744,
    "lng": 129.025123,
    "transit": "지하철 1호선 자갈치역 10번 출구 또는 남포역 2번 출구에서 도보권입니다. 자갈치역·남포동 방면 버스 노선도 많습니다.",
    "parking": "자갈치시장 부설주차장은 24시간 운영(약 121대)하며 10분당 700원·1일 21,000원 안내가 있습니다. 주말에는 매우 혼잡해 대중교통을 권장합니다.",
    "hours": "09:00~18:00 안내 (시장·점포별 상이)",
    "closed": "점포별 상이(명절 등 공지 확인)",
    "phone": "051-713-8000",
    "homepage": "https://www.bisco.or.kr/jagalchimarket/",
    "summary": [
      "자갈치시장은 부산 중구 남포동·충무동 일대 남항 연안에 형성된 국내 최대 규모의 어시장입니다. 자갈치현대화시장, 건어물시장, 어패류시장이 이어져 신선한 해산물을 고르고 바로 회·조개구이 등으로 즐길 수 있습니다.",
      "1호선 자갈치역 10번 출구와 남포역 2번 출구에서 걸어올 수 있고, 국제시장·부평깡통야시장·영도대교와 이어져 부산 원도심 먹거리 코스의 중심이 됩니다."
    ],
    "highlights": [
      "자갈치현대화시장·건어물·어패류 시장",
      "회·조개구이 등 수산물 먹거리",
      "자갈치역 10번 출구·남포역 2번 출구 도보권",
      "영도대교·국제시장·남포동과 인접"
    ],
    "nearby": "국제시장, 부평깡통야시장, 영도대교, 송도해수욕장 방면으로 이어집니다.",
    "tips": "주말 낮에는 시장과 주차장이 매우 혼잡합니다. 구입한 수산물의 손질·포장 조건과 가격은 점포에서 직접 확인하세요.",
    "faq": [
      {
        "q": "자갈치시장은 몇 시까지 하나요?",
        "a": "시장 공식 안내는 09:00~18:00 기준이지만 점포마다 다릅니다. 방문 전 운영기관 안내를 확인하세요."
      },
      {
        "q": "주차 요금은 얼마인가요?",
        "a": "부설주차장은 10분당 700원, 1일 21,000원 안내가 있습니다(약 121대, 24시간). 주말에는 혼잡하니 대중교통이 편합니다."
      }
    ],
    "en": {
      "summary": "Jagalchi Market is Busan's largest seafood market, stretching along the harbour in Nampo-dong. Pick fresh fish and shellfish and eat them on the spot. Jagalchi Station Exit 10 is a short walk."
    },
    "source": "부산시설공단 자갈치시장 공식 홈페이지·부산 중구청 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/jagalchi-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Jagalchi Market 01.jpg’ (CC0, Bernard Gagnon)",
    "qrPng": "/hotspots/qr/jagalchi-market.png",
    "qrSvg": "/hotspots/qr/jagalchi-market.svg",
    "typeGroup": "수산·관광시장"
  },
  {
    "no": 6,
    "slug": "gukje-market",
    "name": "부산 국제시장",
    "nameEn": "Gukje Market (Busan)",
    "region": "부산 중구",
    "regionEn": "Jung-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "전통시장",
    "tagline": "1948년 개장, 부산 대표 종합 재래시장",
    "address": "부산광역시 중구 중구로 32 (신창동4가)",
    "lat": 35.100624,
    "lng": 129.028016,
    "transit": "지하철 1호선 자갈치역 7번 출구에서 도보 약 5~7분, 남포역 1번 출구에서 도보 약 11분입니다. '국제시장' 정류장에 15·40·86·126·186번 등 버스가 정차합니다.",
    "parking": "시장 부설 주차장(약 72대)이 있어 주차할 수 있지만 주말 낮에는 자리가 금방 찹니다.",
    "hours": "09:00~20:00 (점포별 상이)",
    "closed": "일요일 휴무 안내(기관에 따라 매주 또는 1·3주 일요일로 안내가 다름)",
    "phone": "051-245-7389",
    "homepage": "http://gukjemarket.co.kr",
    "summary": [
      "국제시장은 1948년 개장한 부산 중구의 대표 종합 재래시장입니다. 의류·잡화·농수산물·문구·가전 등 생활용품 대부분을 취급해 ‘부산 사람들의 만물상’으로 불리며, 6·25 전쟁 시기 피란민의 삶이 깃든 시장으로도 알려져 있습니다.",
      "자갈치역·남포역에서 도보권이고 자갈치시장, 부평깡통야시장, 보수동 책방골목, 용두산공원으로 이어지는 원도심 도보 여행 코스의 한가운데입니다."
    ],
    "highlights": [
      "1948년 개장한 부산 대표 종합시장",
      "의류·잡화·농수산물·문구·가전",
      "자갈치역·남포역 도보권",
      "자갈치·부평·보수동 책방골목과 이어지는 코스"
    ],
    "nearby": "자갈치시장, 부평깡통야시장, 보수동 책방골목, 용두산공원이 가깝습니다.",
    "tips": "휴무일 안내가 기관마다 달라(매주 일요일 또는 1·3주 일요일) 방문 전 상인회에 확인하는 것이 안전합니다.",
    "faq": [
      {
        "q": "국제시장은 언제 쉬나요?",
        "a": "일요일 휴무로 안내되지만 기관에 따라 매주 일요일 또는 1·3주 일요일로 표기가 다릅니다. 점포별로도 달라 방문 전 확인하세요."
      },
      {
        "q": "어떤 물건을 파나요?",
        "a": "의류·잡화·농수산물·문구·가전 등 생활용품 전반을 취급하는 종합 재래시장입니다."
      }
    ],
    "en": {
      "summary": "Gukje Market opened in 1948 and is Busan's classic all-purpose traditional market, selling clothing, household goods, produce and more. It is a short walk from Jagalchi Station and Nampo Station."
    },
    "source": "부산광역시 비짓부산·부산 중구청 문화관광 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/gukje-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Gukje Market Busan South Korea 01.jpg’ (CC0, Hankook12)",
    "qrPng": "/hotspots/qr/gukje-market.png",
    "qrSvg": "/hotspots/qr/gukje-market.svg",
    "typeGroup": "전통시장"
  },
  {
    "no": 7,
    "slug": "bupyeong-kkangtong-night-market",
    "name": "부평깡통야시장",
    "nameEn": "Bupyeong Kkangtong Night Market",
    "region": "부산 중구",
    "regionEn": "Jung-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "야시장",
    "tagline": "대한민국 1호 야시장, 부산의 밤을 채우는 먹거리 골목",
    "address": "부산광역시 중구 부평1길 48 (부평동2가)",
    "lat": 35.101381,
    "lng": 129.025739,
    "transit": "지하철 1호선 자갈치역 3번 출구에서 도보 약 9~10분, '부평시장' 버스 정류장에서 도보 약 2분입니다.",
    "parking": "부평 공영주차장(중구로33번길 32)을 이용합니다. 저녁 야시장 시간에는 인근 도로가 매우 혼잡합니다.",
    "hours": "낮 시장 08:00~20:00 · 야시장 19:30~23:30 안내(기관에 따라 24:00 표기) · 점포별 상이",
    "closed": "연중무휴 안내(점포별 상이·임시 휴무 공지 확인)",
    "phone": "051-243-1128",
    "homepage": "http://www.bupyeong-market.com/",
    "summary": [
      "부평깡통야시장은 2013년 10월 문을 연 대한민국 1호 야시장입니다. 낮에는 부평시장의 전통시장 골목이 장보기 공간으로, 해가 지면 같은 골목에 먹거리 매대가 들어서 밤 11시대까지 부산의 야식을 만날 수 있습니다.",
      "자갈치역 3번 출구에서 도보 9~10분 거리이고 자갈치시장·국제시장과 이어져 저녁 먹거리 코스로 잡기 좋습니다. 야시장 완구·먹거리 외에도 부평동 일대의 식당가가 함께 붐빕니다."
    ],
    "highlights": [
      "2013년 개장, 대한민국 1호 야시장",
      "낮 전통시장 + 저녁 야시장 먹거리",
      "자갈치역 3번 출구 도보 9~10분",
      "자갈치시장·국제시장과 도보 코스"
    ],
    "nearby": "자갈치시장, 국제시장, 보수동 책방골목, 용두산공원이 도보권입니다.",
    "tips": "야시장 운영 시작 시각과 임시 휴무는 방문 전 부산 중구·비짓부산 공지를 확인하세요. 야시장 골목은 우측통행 안내가 있습니다.",
    "faq": [
      {
        "q": "부평깡통야시장은 몇 시에 여나요?",
        "a": "야시장은 19:30 전후에 개장해 23:30~24:00까지 운영 안내가 있습니다. 점포와 계절에 따라 다를 수 있습니다."
      },
      {
        "q": "낮에도 갈 수 있나요?",
        "a": "네. 같은 자리에 부평시장 전통시장이 있어 낮(08:00~20:00 안내)에는 장보기와 식당 이용이 가능합니다."
      }
    ],
    "en": {
      "summary": "Bupyeong Kkangtong Night Market, opened in 2013 as Korea's first night market, fills the old Bupyeong Market alleys with food stalls from 19:30 to late evening. It is about a 10-minute walk from Jagalchi Station Exit 3."
    },
    "source": "부산 중구청 문화관광·비짓부산·열린관광 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/bupyeong-kkangtong-night-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Food vendor at the Bupyeong Kkangtong Night Market.jpg’ (CC BY-SA 4.0, Christophe95)",
    "qrPng": "/hotspots/qr/bupyeong-kkangtong-night-market.png",
    "qrSvg": "/hotspots/qr/bupyeong-kkangtong-night-market.svg",
    "typeGroup": "야시장"
  },
  {
    "no": 8,
    "slug": "seomun-market",
    "name": "대구 서문시장",
    "nameEn": "Seomun Market (Daegu)",
    "region": "대구 중구",
    "regionEn": "Jung-gu, Daegu",
    "regionGroup": "대구",
    "typeLabel": "전통시장·야시장",
    "tagline": "조선시대 3대 장터, 660면 주차빌딩을 갖춘 대구 대표 시장",
    "address": "대구광역시 중구 큰장로26길 45",
    "lat": 35.86943,
    "lng": 128.580706,
    "transit": "대구 3호선 서문시장역 3번 출구에서 도보 약 3분입니다. 1호선 반월당역에서 3호선으로 환승할 수 있습니다.",
    "parking": "서문시장주차빌딩 공영주차장(큰장로26길 45)이 약 660면 규모로 07:00~22:00 운영합니다. 요금은 10분당 600원(전통시장 50% 할인 300원) 안내가 있으며, 주말 낮에는 만차가 잦습니다.",
    "hours": "시장 09:00~18:00(제2지구 종합상가는 07:00~19:00, 점포별 상이) · 서문야시장 금·토 19:00~23:30, 일 19:00~22:30",
    "closed": "시장 매월 첫째·셋째 일요일 휴무 · 야시장 월~목 휴장(동절기 휴장 기간 있음)",
    "phone": "053-256-6341",
    "homepage": "http://www.nightseomun.com",
    "summary": [
      "서문시장은 조선시대 3대 장터로 불린 대구 중구의 대표 재래시장입니다. 원단·의류·건어물·청과·건강식품 등 지구별로 특화된 상가가 모여 있고, 시장 안에는 660면 규모의 주차빌딩이 있어 차로 찾기도 비교적 수월합니다.",
      "금·토·일 저녁에는 서문야시장이 열려 먹거리와 공연이 어우러집니다. 3호선 서문시장역 3번 출구에서 도보 3분 거리로, 대구 약령시·동성로와도 이어집니다."
    ],
    "highlights": [
      "조선시대 3대 장터로 불리는 대구 대표 시장",
      "서문야시장(금·토·일 저녁)",
      "원단·의류·건어물·청과 지구별 특화",
      "3호선 서문시장역 도보 3분"
    ],
    "nearby": "대구 약령시 한의약박물관, 대구 근대역사관, 동성로, 반월당이 가깝습니다.",
    "tips": "시장 정기휴무는 매월 첫째·셋째 일요일이고, 서문야시장은 월~목요일에 쉬며 겨울에는 휴장 기간이 있으니 방문 전 공지 확인이 필요합니다.",
    "faq": [
      {
        "q": "서문시장 휴무일은 언제인가요?",
        "a": "매월 첫째·셋째 일요일에 쉬고, 둘째·넷째·다섯째 일요일은 영업합니다. 명절 연휴에는 상가별로 다릅니다."
      },
      {
        "q": "서문야시장은 언제 열리나요?",
        "a": "금·토 19:00~23:30, 일 19:00~22:30에 운영하고 월~목요일은 휴장합니다. 동절기에는 휴장 기간이 있습니다."
      },
      {
        "q": "주차는 어디에 하나요?",
        "a": "서문시장주차빌딩(660면)을 07:00~22:00 이용합니다. 야시장은 주차장 마감(22:00)보다 늦게 끝나니 지하철이 편합니다."
      }
    ],
    "en": {
      "summary": "Seomun Market is Daegu's historic traditional market, famous for fabric, clothing and dried seafood. On Friday–Sunday evenings the Seomun Night Market sets up food stalls. Seomun Market Station Exit 3 is a 3-minute walk."
    },
    "source": "열린관광 모두의 여행·대구시 주차포털·서문야시장 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/seomun-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Seomun Night Market, Daegu.jpg’ (CC BY-SA 3.0, Choi2451)",
    "qrPng": "/hotspots/qr/seomun-market.png",
    "qrSvg": "/hotspots/qr/seomun-market.svg",
    "typeGroup": "야시장"
  },
  {
    "no": 9,
    "slug": "nambu-market",
    "name": "전주 남부시장",
    "nameEn": "Jeonju Nambu Market",
    "region": "전북 전주",
    "regionEn": "Jeonju, Jeonbuk",
    "regionGroup": "전북",
    "typeLabel": "전통시장·야시장",
    "tagline": "전주 한옥마을 옆, 청년몰과 금·토 야시장이 있는 시장",
    "address": "전북특별자치도 전주시 완산구 풍남문1길 19-3 (전동)",
    "lat": 35.811972,
    "lng": 127.147353,
    "transit": "전주역에서 12·60·79·109·119·142·508·536·542·546·806·817·871·872번 등 버스로 약 25분(전동성당·한옥마을 하차)입니다. 전주 한옥마을에서 도보권입니다.",
    "parking": "남부시장 천변유료주차장(전동 331, 260대 이상)은 기본 30분 무료, 이후 10분당 200원, 하루 최대 5,000원입니다. 남부주차장(전동 187-14)도 있습니다.",
    "hours": "09:30~23:00(점포별 상이) · 청년몰 11:00~23:00(점포별 상이) · 야시장 금·토 17:00~23:00 안내",
    "closed": "점포별 상이 · 청년몰 월요일 정기휴무 안내",
    "phone": "063-284-1344",
    "homepage": "http://jbsj.kr/?m_code=jjnm",
    "summary": [
      "전주 남부시장은 조선시대 ‘남문밖시장’에서 이어진 전북 전주 완산구의 대표 전통시장입니다. 주단·가구·건어물·채소·과일·약재 등 약 800개 점포가 모여 있고, 시장 6동 2층에는 젊은 상인들이 꾸린 청년몰이 들어서 있습니다.",
      "매주 금·토 저녁에는 ‘남부시장 한옥마을 야시장’이 열려 피순대·녹두전·비빔밥 롤 같은 주전부리를 선보입니다. 풍남문 바로 남쪽, 전주 한옥마을 걸어갈 수 있는 위치라 한옥마을 여행과 함께 묶기 좋습니다."
    ],
    "highlights": [
      "남부시장 한옥마을 야시장(금·토)",
      "2층 청년몰(20여 개 요리·카페·공방)",
      "피순대·녹두전 등 전주 먹거리",
      "전주 한옥마을·풍남문 도보권"
    ],
    "nearby": "전주 한옥마을, 경기전, 전동성당, 풍남문이 도보권입니다.",
    "tips": "청년몰은 월요일에 쉬는 가게가 많고, 야시장은 금·토요일에만 열립니다. 주말·성수기에는 인근 주차장이 붐빕니다.",
    "faq": [
      {
        "q": "전주 남부시장 야시장은 언제 열리나요?",
        "a": "매주 금·토요일 17:00~23:00에 운영한다고 안내되어 있습니다. 날씨·행사에 따라 달라질 수 있습니다."
      },
      {
        "q": "청년몰은 어디에 있나요?",
        "a": "남부시장 6동 2층(풍남문2길 53)에 있습니다. 11:00~23:00 운영 안내이며 월요일 정기휴무입니다."
      }
    ],
    "en": {
      "summary": "Jeonju Nambu Market is a large traditional market beside Jeonju Hanok Village, with a second-floor youth mall and a Friday–Saturday evening night market serving local snacks such as pisundae and mung-bean pancakes."
    },
    "source": "한국관광공사 열린관광·비짓전주 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/nambu-market.jpg",
    "imageCredit": "위키미디어 공용 ‘20240725 Jeonju southern market -Pisundae.jpg’ (CC BY 4.0, Jjw)",
    "qrPng": "/hotspots/qr/nambu-market.png",
    "qrSvg": "/hotspots/qr/nambu-market.svg",
    "typeGroup": "야시장"
  },
  {
    "no": 10,
    "slug": "gangneung-jungang-market",
    "name": "강릉 중앙시장",
    "nameEn": "Gangneung Jungang Market",
    "region": "강원 강릉",
    "regionEn": "Gangneung, Gangwon",
    "regionGroup": "강원",
    "typeLabel": "전통시장",
    "tagline": "강릉역·시외버스터미널에서 가까운 강원 대표 관광시장",
    "address": "강원특별자치도 강릉시 금성로 21 (성남동)",
    "lat": 37.754148,
    "lng": 128.898678,
    "transit": "KTX 강릉역·고속버스터미널에서 시내버스로 약 15분, 택시로 약 6분입니다. '신영극장' 정류장(206번 등)에서 도보 약 5분입니다.",
    "parking": "중앙시장 제1공영주차장(남대천 둔치, 약 390면), 제2공영주차장(주차타워, 62면), 제3공영주차장(월화거리, 35면) 등이 있습니다(유료).",
    "hours": "점포별 상이(시장 안내 확인)",
    "closed": "점포별 상이",
    "phone": "033-648-4447",
    "homepage": "http://gnmarket.or.kr/",
    "summary": [
      "강릉 중앙시장은 강원 강릉시 성남동에 자리한 250여 개 점포 규모의 전통시장입니다. 바다 향이 나는 건어물과 과일, 닭강정·오징어순대 등 강릉 특산 먹거리가 풍성해 강릉 대표 관광시장으로 자리 잡았습니다.",
      "KTX 강릉역과 고속·시외버스터미널에서 시내버스로 15분 거리이고, 제1~3공영주차장이 있어 차로 오기도 편합니다. 안목커피거리·경포호·오죽헌과 함께 강릉 당일 코스로 묶기 좋습니다."
    ],
    "highlights": [
      "252개 점포 규모의 강릉 대표 시장",
      "닭강정·오징어순대·건어물·과일",
      "제1~3공영주차장 운용",
      "안목커피거리·경포호와 이어지는 코스"
    ],
    "nearby": "강릉 안목커피거리, 경포호, 오죽헌이 차로 10~15분 거리입니다.",
    "tips": "점포별 영업시간이 다릅니다. 시장 안 ‘중앙시장’ 정류장과 주차장 위치를 미리 지도에 저장해 두면 편합니다.",
    "faq": [
      {
        "q": "강릉 중앙시장은 어떻게 가나요?",
        "a": "KTX 강릉역·고속버스터미널에서 시내버스로 약 15분, 택시로 약 6분입니다. '신영극장' 정류장에서 도보 약 5분입니다."
      },
      {
        "q": "주차장이 있나요?",
        "a": "제1공영주차장(약 390면), 제2공영주차장(62면), 제3공영주차장(35면) 등이 있습니다(유료)."
      }
    ],
    "en": {
      "summary": "Gangneung Jungang Market is a 250-shop traditional market in central Gangneung, known for dried seafood, fried chicken and squid sundae. It is about 15 minutes by city bus from KTX Gangneung Station."
    },
    "source": "강릉시청·강릉중앙시장 공식 홈페이지·열린관광 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/gangneung-jungang-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Gangneung Jungang Market 20220430 001.jpg’ (CC BY-SA 4.0, Mobius6)",
    "qrPng": "/hotspots/qr/gangneung-jungang-market.png",
    "qrSvg": "/hotspots/qr/gangneung-jungang-market.svg",
    "typeGroup": "전통시장"
  },
  {
    "no": 11,
    "slug": "sokcho-jungang-market",
    "name": "속초 관광수산시장 (속초중앙시장)",
    "nameEn": "Sokcho Jungang Market (Sokcho Tourist & Fishery Market)",
    "region": "강원 속초",
    "regionEn": "Sokcho, Gangwon",
    "regionGroup": "강원",
    "typeLabel": "관광시장",
    "tagline": "오징어순대·아바이순대·닭강정, 속초 대표 관광수산시장",
    "address": "강원특별자치도 속초시 중앙로147번길 12 (중앙동)",
    "lat": 38.20477,
    "lng": 128.5898,
    "transit": "속초 고속·시외버스터미널에서 '관광수산시장' 정류장까지 시내버스로 약 3~10분, 도보 약 10분 이내입니다.",
    "parking": "속초관광수산시장 대형주차장(수복로 191, 약 350대)이 08:00~21:00 운영합니다. 시장에서 1만 원 이상 구매 시 받는 주차권(1매 30분, 하루 최대 2매)으로 무료 주차가 가능하며, 주차장 이용시간 외에는 무료로 안내됩니다.",
    "hours": "08:00~24:00 (점포별 상이)",
    "closed": "점포별 상이(연중무휴 안내)",
    "phone": "033-633-8433",
    "homepage": "https://www.sokcho-central.co.kr/",
    "summary": [
      "속초 관광수산시장(속초중앙시장)은 동해안의 신선한 수산물과 오징어순대·아바이순대·닭강정으로 유명한 속초 대표 관광시장입니다. 지하 1층에는 활어회센터와 건어물·젓갈, 지상 1~2층에는 야채·포목·의류·잡화 상가가 들어서 있습니다.",
      "골목 시장은 비가림 캐노피로 덮여 있고 약 350대를 댈 수 있는 대형주차장이 있어 가족 여행객도 찾기 편합니다. 속초 아바이마을·영금정·속초해수욕장과 가까워 해안 여행 코스로 묶기 좋습니다."
    ],
    "highlights": [
      "오징어순대·아바이순대·닭강정",
      "지하 활어회센터·건어물·젓갈",
      "약 350대 대형주차장",
      "비가림 캐노피와 골목별 특화 시장"
    ],
    "nearby": "속초 아바이마을(청호동), 영금정, 속초해수욕장이 가깝습니다.",
    "tips": "시장에서 1만 원 이상 구매하면 주차권을 받을 수 있으니 결제 시 요청하세요. 08:00~24:00은 시장 전체 안내 기준이며 점포별 영업시간은 다릅니다.",
    "faq": [
      {
        "q": "속초 관광수산시장과 속초중앙시장은 다른 곳인가요?",
        "a": "같은 시장을 가리키는 이름입니다. 주소는 강원특별자치도 속초시 중앙로147번길 12입니다."
      },
      {
        "q": "주차는 무료인가요?",
        "a": "시장에서 1만 원 이상 구매 시 주차권(1매 30분, 하루 최대 2매)을 받을 수 있고, 주차장 이용시간(08:00~21:00) 외에는 무료로 안내됩니다."
      }
    ],
    "en": {
      "summary": "Sokcho Tourist & Fishery Market (also called Sokcho Jungang Market) is famous for squid sundae, abai sundae and fried chicken, with a ground-floor fish market and a large 350-car parking lot."
    },
    "source": "속초중앙시장 공식 홈페이지·열린관광·속초시설관리공단 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/sokcho-jungang-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Fish market in Sokcho.jpg’ (CC BY-SA 4.0, Christophe95)",
    "qrPng": "/hotspots/qr/sokcho-jungang-market.png",
    "qrSvg": "/hotspots/qr/sokcho-jungang-market.svg",
    "typeGroup": "수산·관광시장"
  },
  {
    "no": 12,
    "slug": "dongmun-market",
    "name": "제주 동문재래시장",
    "nameEn": "Jeju Dongmun Market",
    "region": "제주",
    "regionEn": "Jeju-si, Jeju",
    "regionGroup": "제주",
    "typeLabel": "전통시장·야시장",
    "tagline": "제주에서 가장 크고 오래된 상설시장, 동문야시장 운영",
    "address": "제주특별자치도 제주시 관덕로14길 20 (일도일동)",
    "lat": 33.512239,
    "lng": 126.527586,
    "transit": "제주국제공항에서 차로 약 10~15분, 제주시 시외버스터미널에서 도보 약 10~15분입니다. 시내버스 '동문시장' 정류장을 이용합니다.",
    "parking": "시장 옆 동문재래시장 공영주차장이 24시간 운영합니다(유료). 저녁 야시장 시간에는 주차장이 붐빕니다.",
    "hours": "동문시장 07:00~21:00(평균, 점포별 상이) · 동문야시장 동절기(11~4월) 18:00~24:00, 하절기(5~10월) 19:00~24:00",
    "closed": "연중무휴(점포별 상이)",
    "phone": "064-752-3001",
    "homepage": "https://visitjeju.net/kr/detail/view?contentsid=CONT_000000000500745",
    "summary": [
      "동문재래시장은 제주도에서 가장 크고 오래된 상설 재래시장입니다. 신선한 해산물과 한라봉·감귤, 기념품, 길거리 음식이 풍성하고 1~12번 게이트로 출입구가 나뉘어 있어 만날 장소를 정하기 좋습니다.",
      "시장 뒤편에는 푸드트럭 형태의 동문야시장이 열려 밤늦게까지 제주 먹거리를 맛볼 수 있습니다. 공항과 시내에서 가까워 제주 도착 첫날이나 마지막 날 들르기 좋습니다."
    ],
    "highlights": [
      "제주 최대·최고(最古) 상설 재래시장",
      "동문야시장(8번 게이트 근처)",
      "해산물·한라봉·기념품",
      "공항·시내에서 접근 편리"
    ],
    "nearby": "관덕정, 용두암, 탑동 해변공연장, 제주목관아가 가깝습니다.",
    "tips": "야시장은 재료 소진 시 일찍 마감할 수 있습니다. 시장·야시장 시간은 계절에 따라 달라지니 Visit Jeju 안내를 확인하세요.",
    "faq": [
      {
        "q": "동문시장 영업시간은 어떻게 되나요?",
        "a": "동문시장은 07:00~21:00(평균, 점포별 상이)이고 동문야시장은 동절기 18:00~24:00, 하절기 19:00~24:00입니다."
      },
      {
        "q": "야시장은 어디에 있나요?",
        "a": "시장 8번 게이트 근처에 푸드트럭 형태의 동문야시장이 있습니다."
      }
    ],
    "en": {
      "summary": "Dongmun Market is Jeju's largest and oldest permanent market, packed with seafood, hallabong citrus, souvenirs and street food. The Dongmun Night Market runs in the evening near Gate 8."
    },
    "source": "Visit Jeju·제주관광공사 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/markets/dongmun-market.jpg",
    "imageCredit": "위키미디어 공용 ‘Jeju dongmun market 1.JPG’ (CC BY 3.0, thddbwnd)",
    "qrPng": "/hotspots/qr/dongmun-market.png",
    "qrSvg": "/hotspots/qr/dongmun-market.svg",
    "typeGroup": "야시장"
  }
];

export function marketBySlug(slug: string): PlaceGuide | undefined {
  return marketGuides.find((guide) => guide.slug === slug);
}

export function marketPath(slug: string): string {
  return `/markets/${slug}/`;
}

export function marketPathEn(slug: string): string {
  return `/en/markets/${slug}/`;
}
