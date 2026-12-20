/**
 * 전국 대형 종합병원·대학 캠퍼스 가이드 (12곳).
 *
 * - 위치·주소·교통·주차·운영시간·문의·홈페이지는 운영기관·지자체·공공 안내를 2026-12-21 확인해 정리했습니다.
 * - 변동 가능한 운영시간·휴무·요금은 일정/시즌에 따라 다르며, 방문 전 공식 안내를 확인해야 합니다.
 * - 확인되지 않은 항목은 지어내지 않고 "공식 안내 확인"으로 적습니다.
 */
import type { PlaceGuide } from "@/data/place-guide";

export const campusGuides: readonly PlaceGuide[] = [
  {
    "no": 1,
    "slug": "snuh",
    "name": "서울대학교병원",
    "nameEn": "Seoul National University Hospital",
    "region": "서울 종로",
    "regionEn": "Jongno-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "종합병원",
    "tagline": "혜화역 바로 앞, 서울대학교 의과대학 부속 상급종합병원",
    "address": "서울특별시 종로구 대학로 101 (연건동)",
    "lat": 37.579118,
    "lng": 126.998733,
    "transit": "지하철 4호선 혜화역 3번 출구에서 약 100m, 도보 1~2분 거리입니다. 혜화역 1·2번 출구 방면 버스 정류장에서 시내버스·마을버스를 이용할 수 있습니다.",
    "parking": "부설 주차장 약 951대가 있으며 진료·검사·입퇴원 여부에 따라 무료 시간이 다릅니다(진료예약·수납 1시간, 진료·검사·입퇴원 4시간 등). 혼잡하니 대중교통을 권장합니다.",
    "hours": "진료 시간은 과·요일별로 다름(평일 주간 중심, 응급실 24시간)",
    "closed": "토·일·공휴일 외래 휴진(응급실 연중무휴)",
    "phone": "1588-5700 (대표·진료예약)",
    "homepage": "https://www.snuh.org/",
    "summary": [
      "서울대학교병원은 서울대학교 의과대학 부속 상급종합병원으로 종로구 연건동에 있습니다. 1885년 제중원에서 시작한 한국 근대 의료의 출발점으로, 1981년 현 위치에 개원했습니다.",
      "여러 진료과와 응급의료센터, 암·심장·장기이식 등 전문센터를 운영합니다. 혜화역 3번 출구에서 도보 1~2분 거리로 대중교통 접근성이 좋습니다."
    ],
    "highlights": [
      "혜화역 3번 출구 도보 약 1분",
      "상급종합병원·응급의료센터",
      "1885년 제중원에서 이어진 역사",
      "부설 주차장 약 951대"
    ],
    "nearby": "대학로 공연 거리, 마로니에공원, 서울대학교 의과대학 캠퍼스, 낙산공원이 가깝습니다.",
    "tips": "외래 진료는 예약 후 방문하는 것이 좋고, 주차는 진료 확인을 받아야 할인됩니다. 응급실은 24시간 운영됩니다.",
    "faq": [
      {
        "q": "서울대학교병원 대표전화는 무엇인가요?",
        "a": "1588-5700입니다."
      },
      {
        "q": "지하철로 어떻게 가나요?",
        "a": "지하철 4호선 혜화역 3번 출구에서 약 100m, 도보 1~2분 거리입니다."
      }
    ],
    "en": {
      "summary": "Seoul National University Hospital is a tertiary hospital in Jongno-gu, a 1–2 minute walk from Hyehwa Station Exit 3, tracing its roots to Jejungwon in 1885."
    },
    "source": "서울대학교병원 공식 홈페이지·건강보험심사평가원 병원정보, 2026-12-21 확인",
    "typeGroup": "종합병원",
    "cover": "/hotspots/img/campus/snuh.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoulunivhospital.jpg’ (CC BY 4.0, Kimhs5400)",
    "qrPng": "/hotspots/qr/snuh.png",
    "qrSvg": "/hotspots/qr/snuh.svg"
  },
  {
    "no": 2,
    "slug": "gangnam-severance",
    "name": "강남세브란스병원",
    "nameEn": "Gangnam Severance Hospital",
    "region": "서울 강남",
    "regionEn": "Gangnam-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "종합병원",
    "tagline": "한티역 도보권, 연세의료원의 강남권 상급종합병원",
    "address": "서울특별시 강남구 언주로 211 (도곡동)",
    "lat": 37.492343,
    "lng": 127.04661,
    "transit": "수인분당선 한티역 6번 출구에서 도보 약 3~5분 거리입니다. 3호선 매봉역·도곡역에서도 도보권이며, 한티역·도곡중 방면 시내버스가 정차합니다.",
    "parking": "부설 주차장이 있으며 진료·검사·입원 여부에 따라 무료·할인 시간이 다릅니다. 주차요금·운영은 병원 공식 안내를 확인하세요.",
    "hours": "진료 시간은 과·요일별로 다름(평일 주간 중심, 응급실 24시간)",
    "closed": "토·일·공휴일 외래 휴진(응급실 연중무휴)",
    "phone": "1599-6114 (대표·진료예약)",
    "homepage": "https://gs.severance.healthcare/",
    "summary": [
      "강남세브란스병원은 연세대학교 의과대학 부속 상급종합병원으로 서울 강남구 도곡동에 있습니다. 1983년 영동세브란스병원으로 개원한 뒤 2010년 강남세브란스병원으로 이름을 바꿨습니다.",
      "암·심장·소화기·척추 등 분야별 전문센터와 응급진료센터를 운영합니다. 한티역 6번 출구에서 도보권이라 지하철 접근성이 좋습니다."
    ],
    "highlights": [
      "한티역 6번 출구 도보 약 3~5분",
      "연세대 의과대학 부속 상급종합병원",
      "응급진료센터 24시간 운영",
      "암·심장·소화기 등 전문센터"
    ],
    "nearby": "도곡중·한티역 상권, 매봉산, 도곡역, 서울성모병원(고속터미널)이 지하철로 이어집니다.",
    "tips": "외래 진료는 예약 후 방문하고, 응급진료센터는 24시간 접수합니다. 주차장이 혼잡해 지하철 이용이 편합니다.",
    "faq": [
      {
        "q": "강남세브란스병원 대표전화는 무엇인가요?",
        "a": "1599-6114(진료예약 포함)이며, 응급진료센터는 02-2019-3333입니다."
      },
      {
        "q": "가까운 지하철역은 어디인가요?",
        "a": "수인분당선 한티역 6번 출구에서 도보 약 3~5분 거리입니다."
      }
    ],
    "en": {
      "summary": "Gangnam Severance Hospital, part of Yonsei University Health System, is a tertiary hospital in Gangnam-gu near Hanti Station Exit 6."
    },
    "source": "강남세브란스병원 공식 홈페이지·건강보험심사평가원 병원정보, 2026-12-21 확인",
    "typeGroup": "종합병원",
    "cover": "/hotspots/img/campus/gangnam-severance.jpg",
    "imageCredit": "위키미디어 공용 ‘Emergency department gangnam severance.jpg’ (CC BY-SA 3.0, Parkyongjoo)",
    "qrPng": "/hotspots/qr/gangnam-severance.png",
    "qrSvg": "/hotspots/qr/gangnam-severance.svg"
  },
  {
    "no": 3,
    "slug": "amc",
    "name": "서울아산병원",
    "nameEn": "Asan Medical Center",
    "region": "서울 송파",
    "regionEn": "Songpa-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "종합병원",
    "tagline": "국내 최대 규모의 상급종합병원, 잠실나루역 셔틀버스 운행",
    "address": "서울특별시 송파구 올림픽로43길 88 (풍납2동)",
    "lat": 37.526304,
    "lng": 127.109601,
    "transit": "지하철 2호선 잠실나루역 1번 출구에서 병원 셔틀버스(평일 08:30~17:00, 약 10분 간격)가 운행합니다. 8호선 몽촌토성역·5호선 천호역에서도 시내버스로 이동할 수 있습니다.",
    "parking": "신관·동관·서관 지하주차장이 있으며 진료·검사 환자 차량번호를 등록하면 당일 1회 무료입니다. 일반 내원객은 1일 최대 50,000원, 입원환자·보호자는 20,000원입니다.",
    "hours": "진료 시간은 과·요일별로 다름(평일 주간 중심, 응급실 24시간)",
    "closed": "토·일·공휴일 외래 휴진(응급실 연중무휴)",
    "phone": "1688-7575 (대표·진료예약)",
    "homepage": "https://www.amc.seoul.kr/",
    "summary": [
      "서울아산병원은 서울 송파구 풍납동에 있는 상급종합병원으로, 1989년 서울중앙병원으로 개원했습니다. 국내 최대 규모의 병상과 진료과를 갖춘 종합병원으로 장기이식·심장·암 분야가 널리 알려져 있습니다.",
      "잠실나루역과 병원을 오가는 셔틀버스가 있고, 올림픽대교를 통해 서울 동부와 강남·강북에서 접근할 수 있습니다. 응급의료센터는 24시간 운영됩니다."
    ],
    "highlights": [
      "국내 최대 규모의 상급종합병원",
      "잠실나루역 1번 출구 셔틀버스",
      "장기이식·심장·암 전문 치료",
      "지하주차장 진료 환자 1일 1회 무료"
    ],
    "nearby": "풍납토성, 롯데월드타워·석촌호수, 올림픽공원이 가깝습니다.",
    "tips": "셔틀버스는 평일 낮에만 운행하고 주말·공휴일에는 운행하지 않습니다. 외래 진료는 예약 후 방문하고, 주차는 진료 환자 등록을 하세요.",
    "faq": [
      {
        "q": "서울아산병원 대표전화는 무엇인가요?",
        "a": "1688-7575입니다."
      },
      {
        "q": "잠실나루역에서 셔틀버스가 있나요?",
        "a": "네. 잠실나루역 1번 출구 서울책보고 앞에서 평일 08:30~17:00까지 약 10분 간격으로 운행합니다(주말·공휴일 미운행)."
      }
    ],
    "en": {
      "summary": "Asan Medical Center in Songpa-gu is one of Korea's largest tertiary hospitals, with a weekday shuttle bus from Jamsillaru Station Exit 1."
    },
    "source": "서울아산병원 공식 홈페이지·건강보험심사평가원 병원정보, 2026-12-21 확인",
    "typeGroup": "종합병원",
    "cover": "/hotspots/img/campus/amc.jpg",
    "imageCredit": "위키미디어 공용 ‘Asan Medical Center.jpg’ (CC BY-SA 4.0, Edit4567)",
    "qrPng": "/hotspots/qr/amc.png",
    "qrSvg": "/hotspots/qr/amc.svg"
  },
  {
    "no": 4,
    "slug": "severance",
    "name": "세브란스병원",
    "nameEn": "Severance Hospital",
    "region": "서울 서대문",
    "regionEn": "Seodaemun-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "종합병원",
    "tagline": "신촌역 도보권, 1885년 제중원에서 시작한 연세의료원 본원",
    "address": "서울특별시 서대문구 연세로 50-1 (신촌동)",
    "lat": 37.562262,
    "lng": 126.940392,
    "transit": "지하철 2호선 신촌역 3번 출구에서 도보 약 5~7분, 2호선 이대역에서도 도보권입니다. 연세대학교 신촌캠퍼스와 이어져 있습니다.",
    "parking": "부설 주차장이 있으나 병원 주변 도로·주차장이 매우 혼잡합니다. 진료·검사 환자 할인은 병원 공식 안내를 확인하고 대중교통을 권장합니다.",
    "hours": "진료 시간은 과·요일별로 다름(평일 주간 중심, 응급실 24시간)",
    "closed": "토·일·공휴일 외래 휴진(응급실 연중무휴)",
    "phone": "1599-1004 (대표·진료예약)",
    "homepage": "https://sev.severance.healthcare/",
    "summary": [
      "세브란스병원은 연세대학교 의과대학 부속 상급종합병원으로 서울 서대문구 신촌동에 있습니다. 1885년 제중원으로 시작해 한국 최초의 서양식 의료기관이라는 역사를 가집니다.",
      "권역응급의료센터와 암·심장·장기이식 등 전문센터를 운영하며, 연세대학교 신촌캠퍼스와 세브란스 어린이병원·치과대학병원이 함께 있습니다. 신촌역에서 도보권입니다."
    ],
    "highlights": [
      "1885년 제중원에서 시작한 한국 최초 서양식 의료기관",
      "2호선 신촌역 도보 약 5~7분",
      "권역응급의료센터 24시간",
      "연세대 신촌캠퍼스와 연결"
    ],
    "nearby": "연세대학교 신촌캠퍼스, 신촌 연세로 상권, 이대입구 상권이 가깝습니다.",
    "tips": "신촌은 상시 교통이 혼잡해 지하철 이용이 편합니다. 외래 진료는 진료예약센터에서 예약하고 방문하세요.",
    "faq": [
      {
        "q": "세브란스병원 대표전화는 무엇인가요?",
        "a": "1599-1004(진료예약센터)이며, 응급의료센터는 02-2227-7777입니다."
      },
      {
        "q": "신촌역에서 어떻게 가나요?",
        "a": "지하철 2호선 신촌역 3번 출구에서 도보 약 5~7분 거리입니다."
      }
    ],
    "en": {
      "summary": "Severance Hospital in Sinchon is the main hospital of Yonsei University Health System, dating back to Jejungwon in 1885 and a 5–7 minute walk from Sinchon Station."
    },
    "source": "세브란스병원 공식 홈페이지·건강보험심사평가원 병원정보, 2026-12-21 확인",
    "typeGroup": "종합병원",
    "cover": "/hotspots/img/campus/severance.jpg",
    "imageCredit": "위키미디어 공용 ‘Sev2018.jpg’ (CC BY-SA 4.0, Bak1999)",
    "qrPng": "/hotspots/qr/severance.png",
    "qrSvg": "/hotspots/qr/severance.svg"
  },
  {
    "no": 5,
    "slug": "seoul-st-marys",
    "name": "서울성모병원",
    "nameEn": "Seoul St. Mary's Hospital",
    "region": "서울 서초",
    "regionEn": "Seocho-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "종합병원",
    "tagline": "고속터미널역 3번 출구 도보권, 가톨릭대학교 부속 상급종합병원",
    "address": "서울특별시 서초구 반포대로 222 (반포동)",
    "lat": 37.500444,
    "lng": 127.005521,
    "transit": "지하철 3·7·9호선 고속터미널역 3번 출구에서 도보 약 5분입니다. 서울고속버스터미널과 반포 지하상가 방면 버스 정류장이 가깝습니다.",
    "parking": "부설 주차장이 있으며 진료·검사·입원 여부에 따라 할인·무료 시간이 다릅니다. 요금·운영은 병원 공식 안내를 확인하세요.",
    "hours": "진료 시간은 과·요일별로 다름(평일 주간 중심, 응급실 24시간)",
    "closed": "토·일·공휴일 외래 휴진(응급실 연중무휴)",
    "phone": "1588-1511 (대표·진료예약)",
    "homepage": "https://www.cmcseoul.or.kr/",
    "summary": [
      "서울성모병원은 가톨릭대학교 의과대학 부속 상급종합병원으로 서울 서초구 반포동에 있습니다. 2009년 개원한 국내 최대 규모의 병원 중 하나로 암·심장·조혈모세포이식 분야가 유명합니다.",
      "고속터미널역 3번 출구에서 도보권으로 지하철 3·7·9호선 접근성이 좋고, 응급의료센터를 24시간 운영합니다. 인근에 서울고속버스터미널과 반포한강공원이 있습니다."
    ],
    "highlights": [
      "고속터미널역 3번 출구 도보 약 5분",
      "가톨릭대학교 부속 상급종합병원",
      "암·심장·조혈모세포이식 전문",
      "응급의료센터 24시간"
    ],
    "nearby": "서울고속버스터미널, 신세계백화점 강남점, 반포한강공원, 가톨릭대학교 의과대학 캠퍼스가 가깝습니다.",
    "tips": "외래 진료는 예약 후 방문하고, 고속터미널역 지하 상가를 통해 병원으로 갈 수 있습니다. 주차장은 평일 오전에 혼잡합니다.",
    "faq": [
      {
        "q": "서울성모병원 대표전화는 무엇인가요?",
        "a": "1588-1511입니다."
      },
      {
        "q": "가까운 지하철역은 어디인가요?",
        "a": "지하철 3·7·9호선 고속터미널역 3번 출구에서 도보 약 5분 거리입니다."
      }
    ],
    "en": {
      "summary": "Seoul St. Mary's Hospital is the Catholic University of Korea's tertiary hospital in Banpo, a short walk from Express Bus Terminal Station Exit 3."
    },
    "source": "서울성모병원 공식 홈페이지·건강보험심사평가원 병원정보, 2026-12-21 확인",
    "typeGroup": "종합병원",
    "cover": "/hotspots/img/campus/seoul-st-marys.jpg",
    "imageCredit": "위키미디어 공용 ‘가톨릭대학교 서울성모병원.jpg’ (CC0, Aspere)",
    "qrPng": "/hotspots/qr/seoul-st-marys.png",
    "qrSvg": "/hotspots/qr/seoul-st-marys.svg"
  },
  {
    "no": 6,
    "slug": "snubh",
    "name": "분당서울대학교병원",
    "nameEn": "Seoul National University Bundang Hospital",
    "region": "경기 성남",
    "regionEn": "Bundang, Seongnam",
    "regionGroup": "경기",
    "typeLabel": "종합병원",
    "tagline": "미금역·오리역에서 마을버스로 이어지는 성남 분당의 상급종합병원",
    "address": "경기도 성남시 분당구 구미로173번길 82 (구미동)",
    "lat": 37.349269,
    "lng": 127.124135,
    "transit": "분당선·신분당선 미금역 3번 출구에서 마을버스 7·7-1번, 2번 출구에서 51번 버스를 타고 병원 정류장에서 내립니다. 오리역 7번 출구에서는 마을버스 19번을 이용합니다.",
    "parking": "부설 주차장이 있으며 진료·검사 등록 차량은 일정 시간 무료·할인이 적용됩니다. 요금·운영은 병원 공식 안내를 확인하세요.",
    "hours": "진료 시간은 과·요일별로 다름(평일 주간 중심, 응급실 24시간)",
    "closed": "토·일·공휴일 외래 휴진(응급실 연중무휴)",
    "phone": "1588-3369 (대표·진료예약)",
    "homepage": "https://www.snubh.org/",
    "summary": [
      "분당서울대학교병원은 서울대학교 의과대학 부속 상급종합병원으로 경기도 성남시 분당구 구미동에 있습니다. 2003년 개원했으며, 정보기술을 활용한 스마트 병원으로 알려져 있습니다.",
      "미금역·오리역에서 마을버스로 연결되고, 진료·검사·입원 관련 전문센터와 응급의료센터를 운영합니다. 분당·판교·용인 수지에서 접근하기 좋습니다."
    ],
    "highlights": [
      "미금역·오리역 마을버스 연결",
      "서울대학교 의과대학 부속 상급종합병원",
      "2003년 개원한 첨단 스마트 병원",
      "응급의료센터 24시간"
    ],
    "nearby": "미금역 상권, 분당중앙공원, 성남시청, 판교테크노밸리가 가깝습니다.",
    "tips": "미금역에서 병원까지 마을버스를 타면 빠르지만 배차 간격을 확인하세요. 외래 진료는 예약 후 방문하는 것이 좋습니다.",
    "faq": [
      {
        "q": "분당서울대학교병원 대표전화는 무엇인가요?",
        "a": "1588-3369입니다."
      },
      {
        "q": "미금역에서 어떻게 가나요?",
        "a": "미금역 3번 출구에서 마을버스 7·7-1번, 2번 출구에서 51번 버스를 타면 병원에 도착합니다."
      }
    ],
    "en": {
      "summary": "Seoul National University Bundang Hospital in Seongnam is a tertiary hospital opened in 2003, reached by village bus from Migeum or Ori Station."
    },
    "source": "분당서울대학교병원 공식 홈페이지·건강보험심사평가원 병원정보, 2026-12-21 확인",
    "typeGroup": "종합병원",
    "cover": "/hotspots/img/campus/snubh.jpg",
    "imageCredit": "위키미디어 공용 ‘(picture) Seoul National University Bundang Hospital.jpg’ (CC0, Myminje)",
    "qrPng": "/hotspots/qr/snubh.png",
    "qrSvg": "/hotspots/qr/snubh.svg"
  },
  {
    "no": 7,
    "slug": "snu-gwanak",
    "name": "서울대학교 관악캠퍼스",
    "nameEn": "Seoul National University Gwanak Campus",
    "region": "서울 관악",
    "regionEn": "Gwanak-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "대학 캠퍼스",
    "tagline": "관악산 자락에 250여 개 건물이 모인 서울대학교의 메인 캠퍼스",
    "address": "서울특별시 관악구 관악로 1 (대학동)",
    "lat": 37.458115,
    "lng": 126.952161,
    "transit": "지하철 2호선 서울대입구역 3번 출구에서 관악캠퍼스 방면 버스(5511·5513·5515·5516 등)로 이동합니다. 제2공학관·정문·후문 등 하차 정류장이 나뉘어 있어 건물에 따라 확인이 필요합니다.",
    "parking": "교내 주차장이 있으나 학기 중·행사 시 혼잡하고 외부 차량 요금·제한이 있습니다. 대학 공식 안내를 확인하고 가급적 버스·셔틀을 이용하세요.",
    "hours": "캠퍼스 상시 개방 · 주요 건물·박물관·도서관 운영시간은 시설별로 다름",
    "closed": "연중무휴(시설별 휴관일 있음)",
    "phone": "02-880-5114 (대표)",
    "homepage": "https://www.snu.ac.kr/",
    "summary": [
      "서울대학교 관악캠퍼스는 서울 관악구 대학동에 있는 서울대학교의 메인 캠퍼스입니다. 1975년 관악캠퍼스로 통합 이전한 후 250여 개 건물이 관악산 자락에 펼쳐져 있습니다.",
      "중앙도서관, 규장각, 서울대학교 박물관, 미술관 등 공개 시설과 학생 식당·카페가 있어 캠퍼스 투어로도 찾습니다. 관악산 등산로와 바로 이어집니다."
    ],
    "highlights": [
      "1975년 준공한 서울대 메인 캠퍼스",
      "중앙도서관·규장각·박물관·미술관",
      "2호선 서울대입구역에서 버스로 연결",
      "관악산 등산로와 인접"
    ],
    "nearby": "관악산 공원, 서울대입구역(샤로수길) 상권, 낙성대공원, 예술의전당이 가깝습니다.",
    "tips": "캠퍼스가 넓어 건물마다 가까운 버스 정류장이 다릅니다. 외부인 출입 시 일부 건물은 사전 안내가 필요할 수 있습니다.",
    "faq": [
      {
        "q": "서울대학교 관악캠퍼스 주소는 어디인가요?",
        "a": "서울특별시 관악구 관악로 1이며 대표전화는 02-880-5114입니다."
      },
      {
        "q": "지하철로 어떻게 가나요?",
        "a": "2호선 서울대입구역 3번 출구에서 관악캠퍼스 방면 버스를 이용합니다."
      }
    ],
    "en": {
      "summary": "Seoul National University's Gwanak Campus, established in 1975, sits at the foot of Gwanaksan in Gwanak-gu and is reached by bus from Seoul National University Station on Line 2."
    },
    "source": "서울대학교 공식 홈페이지 안내, 2026-12-21 확인",
    "typeGroup": "대학 캠퍼스",
    "cover": "/hotspots/img/campus/snu-gwanak.jpg",
    "imageCredit": "위키미디어 공용 ‘정문광장.jpg’ (CC BY-SA 4.0, 서어현)",
    "qrPng": "/hotspots/qr/snu-gwanak.png",
    "qrSvg": "/hotspots/qr/snu-gwanak.svg"
  },
  {
    "no": 8,
    "slug": "yonsei-sinchon",
    "name": "연세대학교 신촌캠퍼스",
    "nameEn": "Yonsei University Sinchon Campus",
    "region": "서울 서대문",
    "regionEn": "Seodaemun-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "대학 캠퍼스",
    "tagline": "신촌역 도보권, 연세로를 따라 이어진 아늑한 캠퍼스",
    "address": "서울특별시 서대문구 연세로 50 (신촌동)",
    "lat": 37.567836,
    "lng": 126.939375,
    "transit": "지하철 2호선 신촌역 1번 출구에서 연세로를 따라 도보 약 5~8분입니다. 2호선 이대역에서도 도보권이며, 연세로에는 시내버스가 자주 운행합니다.",
    "parking": "교내 주차장이 있으나 행사·학기 중 혼잡하고 외부 차량 요금·제한이 있습니다. 지하철·버스 이용이 편합니다.",
    "hours": "캠퍼스 상시 개방 · 주요 건물·도서관 운영시간은 시설별로 다름",
    "closed": "연중무휴(시설별 휴관일 있음)",
    "phone": "02-2123-2114 (신촌캠퍼스 대표)",
    "homepage": "https://www.yonsei.ac.kr/",
    "summary": [
      "연세대학교 신촌캠퍼스는 서울 서대문구 신촌동에 있는 연세대학교의 대표 캠퍼스입니다. 언더우드관·스팀슨관 등 1920년대 지어진 건물과 백양로, 중앙도서관이 어우러져 있습니다.",
      "신촌역 1번 출구에서 연세로를 따라 걸어 들어올 수 있고, 연세대학교 백주년기념관과 세브란스병원이 캠퍼스와 이어집니다. 신촌 상권과 이대 상권이 가깝습니다."
    ],
    "highlights": [
      "2호선 신촌역 1번 출구 도보 약 5~8분",
      "언더우드관·스팀슨관 등 근대 건축",
      "백양로·중앙도서관·백주년기념관",
      "세브란스병원과 캠퍼스 연결"
    ],
    "nearby": "신촌 연세로 상권, 이화여자대학교, 세브란스병원, 홍대입구가 가깝습니다.",
    "tips": "캠퍼스는 완만한 언덕이 있어 걸어 다니기 편하지만, 큰 행사가 있는 날에는 교내 주차가 통제될 수 있습니다.",
    "faq": [
      {
        "q": "연세대학교 신촌캠퍼스 주소는 어디인가요?",
        "a": "서울특별시 서대문구 연세로 50이며 대표전화는 02-2123-2114입니다."
      },
      {
        "q": "신촌역에서 도보로 갈 수 있나요?",
        "a": "네. 2호선 신촌역 1번 출구에서 연세로를 따라 도보 약 5~8분 거리입니다."
      }
    ],
    "en": {
      "summary": "Yonsei University's Sinchon Campus in Seodaemun-gu features historic buildings and Baekyang-ro, about a 5–8 minute walk from Sinchon Station Exit 1."
    },
    "source": "연세대학교 공식 홈페이지 안내, 2026-12-21 확인",
    "typeGroup": "대학 캠퍼스",
    "cover": "/hotspots/img/campus/yonsei-sinchon.jpg",
    "imageCredit": "위키미디어 공용 ‘Main Library at Yonsei University.jpg’ (CC BY 4.0, Thinkinglex)",
    "qrPng": "/hotspots/qr/yonsei-sinchon.png",
    "qrSvg": "/hotspots/qr/yonsei-sinchon.svg"
  },
  {
    "no": 9,
    "slug": "korea-anam",
    "name": "고려대학교 안암캠퍼스",
    "nameEn": "Korea University Anam Campus",
    "region": "서울 성북",
    "regionEn": "Seongbuk-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "대학 캠퍼스",
    "tagline": "고려대역·안암역 사이, 석탑과 중앙광장이 있는 서울캠퍼스",
    "address": "서울특별시 성북구 안암로 145 (안암동)",
    "lat": 37.589257,
    "lng": 127.034678,
    "transit": "지하철 6호선 고려대역 1번 출구(인문사회계)와 안암역 4번 출구(자연계·고대의료원), 2번 출구(정경대 후문)가 캠퍼스로 이어집니다. 고려대역·안암역 정류장에서 시내버스도 운행합니다.",
    "parking": "교내 주차장이 있으나 학기 중·행사 시 혼잡하고 외부 차량 요금·제한이 있습니다. 지하철 6호선 이용이 편합니다.",
    "hours": "캠퍼스 상시 개방 · 주요 건물·도서관·박물관 운영시간은 시설별로 다름",
    "closed": "연중무휴(시설별 휴관일 있음)",
    "phone": "02-3290-1114 (대표)",
    "homepage": "https://www.korea.ac.kr/",
    "summary": [
      "고려대학교 안암캠퍼스는 서울 성북구 안암동에 있는 고려대학교의 서울캠퍼스입니다. 중앙광장과 본관, 중앙도서관, 고려대학교 박물관이 자리하고 있습니다.",
      "6호선 고려대역 1번 출구와 안암역 2·4번 출구가 캠퍼스 진입로와 이어져 찾기 쉽습니다. 고려대학교 안암병원과 의료원이 함께 있어 의료 접근성도 좋습니다."
    ],
    "highlights": [
      "6호선 고려대역 1번 출구·안암역 2·4번 출구",
      "중앙광장·본관·중앙도서관",
      "고려대학교 박물관·체육관",
      "고려대 안암병원·의료원 인접"
    ],
    "nearby": "고려대 안암병원, 안암동 상권, 개운사, 성북동 전통 거리가 가깝습니다.",
    "tips": "인문사회계와 자연계가 6호선 두 역에 나뉘어 있으니 가려는 건물에 맞는 역을 고르세요. 외부인 출입·주차는 학교 안내를 확인하세요.",
    "faq": [
      {
        "q": "고려대학교 안암캠퍼스 주소는 어디인가요?",
        "a": "서울특별시 성북구 안암로 145이며 대표전화는 02-3290-1114입니다."
      },
      {
        "q": "지하철로 어떻게 가나요?",
        "a": "6호선 고려대역 1번 출구는 인문사회계, 안암역 4번 출구는 자연계·고대의료원으로 이어집니다."
      }
    ],
    "en": {
      "summary": "Korea University's Anam Campus in Seongbuk-gu connects to Korea University Station Exit 1 and Anam Station Exits 2 and 4 on Line 6."
    },
    "source": "고려대학교 공식 홈페이지 안내, 2026-12-21 확인",
    "typeGroup": "대학 캠퍼스",
    "cover": "/hotspots/img/campus/korea-anam.jpg",
    "imageCredit": "위키미디어 공용 ‘Korea University Anam Campus.jpg’ (CC BY-SA 4.0, Mannaa mohamed)",
    "qrPng": "/hotspots/qr/korea-anam.png",
    "qrSvg": "/hotspots/qr/korea-anam.svg"
  },
  {
    "no": 10,
    "slug": "skku-hssc",
    "name": "성균관대학교 인문사회과학캠퍼스",
    "nameEn": "Sungkyunkwan University Humanities and Social Sciences Campus",
    "region": "서울 종로",
    "regionEn": "Jongno-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "대학 캠퍼스",
    "tagline": "명륜당과 600주년기념관이 함께 있는 성균관대학교 서울 캠퍼스",
    "address": "서울특별시 종로구 성균관로 25-2 (명륜3가)",
    "lat": 37.587046,
    "lng": 126.990626,
    "transit": "지하철 4호선 혜화역 4번 출구에서 도보 약 15~20분(약 1.2km), 1번 출구에서 학교 셔틀버스(학기 중 평일)를 이용합니다. 3호선 안국역 2번 출구, 1호선 종각역 2·3번 출구에서 마을버스 종로02번도 운행합니다.",
    "parking": "교내 주차장이 있으나 행사·학기 중 혼잡하고 외부 차량 요금·제한이 있습니다. 혜화역에서 셔틀·마을버스를 이용하는 것이 편합니다.",
    "hours": "캠퍼스 상시 개방 · 주요 건물·박물관·도서관 운영시간은 시설별로 다름",
    "closed": "연중무휴(시설별 휴관일 있음)",
    "phone": "02-760-0114 (인문사회과학캠퍼스 대표)",
    "homepage": "https://www.skku.edu/",
    "summary": [
      "성균관대학교 인문사회과학캠퍼스는 서울 종로구 명륜3가에 있는 성균관대학교의 서울 캠퍼스입니다. 1398년 성균관이 있던 자리로, 명륜당·대성전 같은 유교 유적과 600주년기념관이 함께 있습니다.",
      "혜화역에서 도보거나 셔틀버스로 갈 수 있고, 안국역·종각역에서는 마을버스 종로02번이 캠퍼스 안까지 들어옵니다. 창경궁·성균관 유적과 이어져 있어 역사 산책로로도 좋습니다."
    ],
    "highlights": [
      "1398년 성균관 터에 자리한 캠퍼스",
      "명륜당·대성전 등 유교 유적",
      "혜화역 1번 출구 셔틀버스·종로02번 마을버스",
      "600주년기념관·성균관대학교 박물관"
    ],
    "nearby": "창경궁·창덕궁, 성균관 유적, 혜화역 대학로 공연 거리, 북촌이 가깝습니다.",
    "tips": "혜화역에서 도보로는 약 15~20분 걸려 셔틀버스나 마을버스를 타는 것이 빠릅니다. 셔틀버스는 주말·공휴일에는 운행하지 않습니다.",
    "faq": [
      {
        "q": "성균관대학교 인문사회과학캠퍼스 주소는 어디인가요?",
        "a": "서울특별시 종로구 성균관로 25-2이며 대표전화는 02-760-0114입니다."
      },
      {
        "q": "혜화역에서 어떻게 가나요?",
        "a": "4호선 혜화역 4번 출구에서 도보 약 15~20분이며, 1번 출구에서 학기 중 평일 셔틀버스를 이용할 수 있습니다."
      }
    ],
    "en": {
      "summary": "Sungkyunkwan University's Humanities and Social Sciences Campus sits on the historic 1398 Sungkyunkwan site in Jongno-gu, near Hyehwa Station."
    },
    "source": "성균관대학교 공식 홈페이지 안내, 2026-12-21 확인",
    "typeGroup": "대학 캠퍼스",
    "cover": "/hotspots/img/campus/skku-hssc.jpg",
    "imageCredit": "위키미디어 공용 ‘Sungkyunkwan University Bicheondang and 600th Anniversary Hall.jpg’ (CC BY-SA 4.0, S h y numis)",
    "qrPng": "/hotspots/qr/skku-hssc.png",
    "qrSvg": "/hotspots/qr/skku-hssc.svg"
  },
  {
    "no": 11,
    "slug": "kaist",
    "name": "KAIST 대전본원",
    "nameEn": "KAIST Daejeon Main Campus",
    "region": "대전 유성",
    "regionEn": "Yuseong-gu, Daejeon",
    "regionGroup": "대전",
    "typeLabel": "대학 캠퍼스",
    "tagline": "대전 대덕연구개발특구에 자리한 한국과학기술원 본원",
    "address": "대전광역시 유성구 대학로 291 (구성동)",
    "lat": 36.370305,
    "lng": 127.362012,
    "transit": "대전 도시철도 1호선 월평역(KAIST)에서 택시 약 1.7km 또는 평일 셔틀버스를 이용합니다. 대전역에서는 606번 버스로 서구보건소에서 104번으로 환승하거나, 유성복합터미널에서는 121번 버스를 이용할 수 있습니다.",
    "parking": "교내 주차장이 있으나 학기 중·행사 시 혼잡하고 외부 차량 요금·제한이 있습니다. 대학 공식 안내를 확인하세요.",
    "hours": "캠퍼스 상시 개방 · 주요 건물·도서관 운영시간은 시설별로 다름",
    "closed": "연중무휴(시설별 휴관일 있음)",
    "phone": "042-350-2114 (대표)",
    "homepage": "https://www.kaist.ac.kr/",
    "summary": [
      "KAIST(한국과학기술원) 대전본원은 대전 유성구 대덕연구개발특구에 있는 이공계 특수대학원 대학의 캠퍼스입니다. 1971년 한국과학원으로 출범해 1981년 한국과학기술원으로 통합되었습니다.",
      "넓은 잔디밭과 연구동, KAIST 학술문화관·캠퍼스 도서관이 자리하고 있으며, 월평역에서 셔틀버스·택시로 연결됩니다. 대전 도심과 대덕연구단지 사이에 있습니다."
    ],
    "highlights": [
      "1971년 출범한 이공계 특수대학원",
      "대덕연구개발특구 안의 넓은 캠퍼스",
      "대전 1호선 월평역에서 셔틀·택시",
      "KAIST 학술문화관·연구동"
    ],
    "nearby": "대덕연구단지, 국립중앙과학관, 엑스포과학공원, 유성온천이 가깝습니다.",
    "tips": "대중교통으로는 월평역에서 택시나 평일 셔틀버스를 이용하는 것이 빠릅니다. 셔틀버스는 주말·공휴일에는 운행하지 않습니다.",
    "faq": [
      {
        "q": "KAIST 대전본원 주소는 어디인가요?",
        "a": "대전광역시 유성구 대학로 291이며 대표전화는 042-350-2114입니다."
      },
      {
        "q": "대전역에서 어떻게 가나요?",
        "a": "대전역에서 606번 버스로 서구보건소까지 간 뒤 104번 버스로 환승해 KAIST 정류장에서 내리거나, 도시철도 1호선 월평역에서 셔틀·택시를 이용합니다."
      }
    ],
    "en": {
      "summary": "KAIST's Daejeon main campus in Yuseong-gu is Korea's leading science and technology university, reached by shuttle or taxi from Wolpyeong Station on Line 1."
    },
    "source": "KAIST 공식 홈페이지 안내, 2026-12-21 확인",
    "typeGroup": "대학 캠퍼스",
    "cover": "/hotspots/img/campus/kaist.jpg",
    "imageCredit": "위키미디어 공용 ‘KAIST Main entrance.jpg’ (CC BY 2.0 kr, revi)",
    "qrPng": "/hotspots/qr/kaist.png",
    "qrSvg": "/hotspots/qr/kaist.svg"
  },
  {
    "no": 12,
    "slug": "pusan-university",
    "name": "부산대학교 부산캠퍼스",
    "nameEn": "Pusan National University Busan Campus",
    "region": "부산 금정",
    "regionEn": "Geumjeong-gu, Busan",
    "regionGroup": "부산",
    "typeLabel": "대학 캠퍼스",
    "tagline": "부산대역·장전역 사이, 금정산 자락의 부산대학교 대표 캠퍼스",
    "address": "부산광역시 금정구 부산대학로63번길 2 (장전동)",
    "lat": 35.23435,
    "lng": 129.078407,
    "transit": "부산 도시철도 1호선 부산대역 3번 출구에서 도보 약 10~15분입니다. 상남국제회관·북문 방면은 장전역에서 내려 경사로를 올라가면 빠릅니다. 부산역에서 1호선으로 약 30분 걸립니다.",
    "parking": "교내 주차장이 있으나 학기 중·행사 시 혼잡하고 외부 차량 요금·제한이 있습니다. 도시철도 1호선 이용이 편합니다.",
    "hours": "캠퍼스 상시 개방 · 주요 건물·도서관 운영시간은 시설별로 다름",
    "closed": "연중무휴(시설별 휴관일 있음)",
    "phone": "051-512-0311 (대표)",
    "homepage": "https://www.pusan.ac.kr/",
    "summary": [
      "부산대학교 부산캠퍼스는 부산 금정구 장전동에 있는 부산대학교의 대표 캠퍼스입니다. 금정산 자락에 넓게 펼쳐져 있으며, 본관·중앙도서관·학생회관과 부산대학교 박물관이 있습니다.",
      "부산 도시철도 1호선 부산대역 3번 출구에서 정문까지 도보 약 10~15분이고, 장전역 쪽은 상남국제회관·북문으로 이어집니다. 부산대역 주변에는 젊은 상권이 형성되어 있습니다."
    ],
    "highlights": [
      "금정산 자락의 부산대학교 대표 캠퍼스",
      "1호선 부산대역 3번 출구 도보 약 10~15분",
      "부산대학교 박물관·중앙도서관",
      "장전역 방면 상남국제회관·북문"
    ],
    "nearby": "금정산성, 장전동 상권, 부산대역 상권, 범어사(1호선)가 가깝습니다.",
    "tips": "정문에서 캠퍼스 안이 오르막이라 셔틀버스·시내버스를 이용하면 편합니다. 외부인 출입·주차는 학교 안내를 확인하세요.",
    "faq": [
      {
        "q": "부산대학교 부산캠퍼스 주소는 어디인가요?",
        "a": "부산광역시 금정구 부산대학로63번길 2이며 대표전화는 051-512-0311입니다."
      },
      {
        "q": "부산역에서 어떻게 가나요?",
        "a": "부산 도시철도 1호선 부산역에서 노포 방면 열차를 타고 부산대역에서 내려 3번 출구로 나오면 도보 약 10~15분 거리입니다."
      }
    ],
    "en": {
      "summary": "Pusan National University's Busan Campus lies at the foot of Geumjeongsan in Geumjeong-gu, about 10–15 minutes on foot from Pusan National University Station Exit 3."
    },
    "source": "부산대학교 공식 홈페이지 안내, 2026-12-21 확인",
    "typeGroup": "대학 캠퍼스",
    "cover": "/hotspots/img/campus/pusan-university.jpg",
    "imageCredit": "위키미디어 공용 ‘Pusan Natl Univ by Ficell 006.jpg’ (Public domain, Hansol Jeong)",
    "qrPng": "/hotspots/qr/pusan-university.png",
    "qrSvg": "/hotspots/qr/pusan-university.svg"
  }
];

export function campusBySlug(slug: string): PlaceGuide | undefined {
  return campusGuides.find((guide) => guide.slug === slug);
}

export function campusPath(slug: string): string {
  return `/campus/${slug}/`;
}

export function campusPathEn(slug: string): string {
  return `/en/campus/${slug}/`;
}
