/**
 * 전국 대형 콘서트장·경기장·공연장 가이드 (12곳).
 *
 * - 위치·주소·교통·주차·운영시간·문의·홈페이지는 운영기관·지자체·공공 관광 안내를 2026-12-21 확인해 정리했습니다.
 * - 변동 가능한 운영시간·휴무·요금은 점포/일정에 따라 다르며, 방문 전 공식 안내를 확인해야 합니다.
 * - 확인되지 않은 항목은 지어내지 않고 "공식 안내 확인"으로 적습니다.
 */
import type { PlaceGuide } from "@/data/place-guide";

export const venueGuides: readonly PlaceGuide[] = [
  {
    "no": 1,
    "slug": "kspo-dome",
    "name": "KSPO DOME (올림픽체조경기장)",
    "nameEn": "KSPO DOME (Olympic Gymnastics Arena)",
    "region": "서울 송파",
    "regionEn": "Songpa, Seoul",
    "regionGroup": "서울",
    "typeLabel": "콘서트장",
    "tagline": "15,000석 규모, 올림픽공원 안 대표 대형 콘서트 공연장",
    "address": "서울특별시 송파구 올림픽로 424 (방이동, 올림픽공원 내)",
    "lat": 37.519224,
    "lng": 127.12747,
    "transit": "지하철 5호선·9호선 올림픽공원역 3번 출구에서 올림픽공원으로 진입합니다. 8호선 몽촌토성역 1번 출구, 9호선 한성백제역 2번 출구도 이용할 수 있지만 KSPO DOME은 올림픽공원역 3번 출구가 가깝습니다.",
    "parking": "가까운 공원 입구는 동2문·북2문, 가까운 주차장은 P5(약 176~181대, 06:00~22:00)입니다. 공원 주차요금은 소형 10분당 600원·일 최대 20,000원이며 10분 이내 출차는 무료입니다. 공연일에는 혼잡하니 대중교통을 권장합니다.",
    "hours": "공연·행사 일정에 따라 다릅니다(대관 시간 07:00~24:00)",
    "closed": "공연 일정에 따라 다름",
    "phone": "02-2180-3564~5 (올림픽공원 고객안내)",
    "homepage": "https://www.ksponco.or.kr/menu.es?mid=a10405060100",
    "summary": [
      "KSPO DOME(올림픽체조경기장)은 서울 송파구 올림픽공원 안에 있는 수용인원 15,000석 규모의 다목적 체육관입니다. 수납식 객석과 상부 리깅 시스템을 갖춰 대형 콘서트와 각종 행사가 꾸준히 열립니다.",
      "지하 1층·지상 3층, 연면적 30,548㎡ 규모로 1988 서울올림픽 체조 경기장으로 지어졌습니다. 공연마다 무대 위치와 좌석 배치가 달라지므로 예매 전 해당 공연의 좌석배치도를 확인해야 합니다."
    ],
    "highlights": [
      "수용인원 15,000석(시설개요 기준)",
      "수납식 객석·상부 리깅이 가능한 다목적 체육관",
      "5·9호선 올림픽공원역 3번 출구",
      "공연마다 달라지는 좌석배치도 예매처 확인"
    ],
    "nearby": "올림픽공원, 한성백제박물관, 올림픽공원 평화의문 광장이 가깝습니다.",
    "tips": "공연일에는 올림픽공원 P5 주차장이 매우 혼잡하고 관람 티켓 할인은 없습니다. 5호선·9호선 올림픽공원역 3번 출구를 이용하세요.",
    "faq": [
      {
        "q": "KSPO DOME 수용인원은 몇 명인가요?",
        "a": "시설개요에는 15,000석, 소개 본문에는 14,594명으로 적혀 있습니다. 공연별 좌석 배치는 예매처에서 확인하세요."
      },
      {
        "q": "지하철로 어떻게 가나요?",
        "a": "5호선·9호선 올림픽공원역 3번 출구에서 올림픽공원으로 진입합니다."
      },
      {
        "q": "주차는 어디에 하나요?",
        "a": "동2문·북2문 쪽 P5 주차장(약 176~181대, 06:00~22:00)을 이용합니다. 공연일에는 대중교통을 권장합니다."
      }
    ],
    "en": {
      "summary": "KSPO DOME is a 15,000-seat multipurpose arena inside Seoul Olympic Park, hosting major concerts and events. Take Seoul Subway Line 5 or 9 to Olympic Park Station Exit 3."
    },
    "source": "한국체육산업개발 KSPO DOME 공식 안내·올림픽공원 주차 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/kspo-dome.jpg",
    "imageCredit": "위키미디어 공용 ‘올림픽체조.jpg’ (CC BY-SA 4.0, Moonhayun)",
    "qrPng": "/hotspots/qr/kspo-dome.png",
    "qrSvg": "/hotspots/qr/kspo-dome.svg",
    "typeGroup": "콘서트장"
  },
  {
    "no": 2,
    "slug": "gocheok-skydome",
    "name": "고척스카이돔",
    "nameEn": "Gocheok Sky Dome",
    "region": "서울 구로",
    "regionEn": "Guro, Seoul",
    "regionGroup": "서울",
    "typeLabel": "경기장·공연장",
    "tagline": "국내 최초 돔구장, 16,601석 규모의 야구·공연 복합 시설",
    "address": "서울특별시 구로구 경인로 430 (고척동)",
    "lat": 37.498194,
    "lng": 126.867073,
    "transit": "지하철 1호선 구일역 2번 출구에서 약 100m, 도보 약 3분입니다. 신도림역 1·5번 출구에서 버스로 3정거장(160번 등), 구로역 2번 출구에서 도보 약 20분입니다.",
    "parking": "주차면수 484면으로 협소합니다. 경기·공연일에는 인근 교통이 매우 혼잡해 대중교통(1호선 구일역)을 권장합니다.",
    "hours": "경기·공연 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "02-2128-2300 / 1666-3102",
    "homepage": "https://www.sisul.or.kr/open_content/skydome/",
    "summary": [
      "고척스카이돔은 서울 구로구 고척동에 있는 국내 최초의 돔구장입니다. 지하 2층·지상 4층, 연면적 83,623㎡ 규모에 관람석 16,601석을 갖춰 프로야구 경기 외에 콘서트와 각종 행사가 열립니다.",
      "지하철 1호선 구일역 2번 출구에서 도보 3분이면 정면 출입문에 닿습니다. 주차면이 484면으로 적고 경기·공연일에는 출차 대기까지 길어 대중교통 이용이 훨씬 편합니다."
    ],
    "highlights": [
      "관람석 16,601석",
      "지하2층·지상4층, 연면적 83,623㎡",
      "1호선 구일역 2번 출구 도보 3분",
      "야구 시즌 외 콘서트·행사 개최"
    ],
    "nearby": "고척근린공원, 안양천, 동양미래대학교가 가깝습니다.",
    "tips": "경기·공연 종료 후 출차가 한꺼번에 몰립니다. 구일역 2번 출구 도보 3분 노선이 가장 편합니다.",
    "faq": [
      {
        "q": "고척스카이돔은 어떤 지하철역에서 가깝나요?",
        "a": "1호선 구일역 2번 출구에서 약 100m, 도보 3분입니다."
      },
      {
        "q": "주차면이 많나요?",
        "a": "484면으로 협소합니다. 경기·공연일에는 대중교통을 이용하는 것이 좋습니다."
      }
    ],
    "en": {
      "summary": "Gocheok Sky Dome is Korea's first domed baseball stadium, with 16,601 seats, also used for concerts and events. Guil Station Exit 2 on Line 1 is a 3-minute walk."
    },
    "source": "서울시설공단 고척스카이돔 공식 홈페이지·키움 히어로즈 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/gocheok-skydome.jpg",
    "imageCredit": "위키미디어 공용 ‘Gocheok Sky Dome (36530170325).jpg’ (CC BY-SA 2.0, redlegsfan21 from Vandalia, OH, United States)",
    "qrPng": "/hotspots/qr/gocheok-skydome.png",
    "qrSvg": "/hotspots/qr/gocheok-skydome.svg",
    "typeGroup": "공연장"
  },
  {
    "no": 3,
    "slug": "jamsil-sports-complex",
    "name": "잠실종합운동장",
    "nameEn": "Jamsil Sports Complex (Seoul Olympic Stadium)",
    "region": "서울 송파",
    "regionEn": "Songpa, Seoul",
    "regionGroup": "서울",
    "typeLabel": "경기장·공연장",
    "tagline": "서울올림픽 주경기장과 야구장·실내체육관이 모인 복합 체육 시설",
    "address": "서울특별시 송파구 올림픽로 25 (잠실동)",
    "lat": 37.515026,
    "lng": 127.073725,
    "transit": "지하철 2호선 종합운동장역 6·7번 출구에서 올림픽주경기장까지 약 600m, 9호선 종합운동장역 9번 출구는 실내체육관 쪽 약 600m입니다. 티켓에 적힌 시설에 따라 가까운 출구가 다릅니다.",
    "parking": "부설주차장은 876면 규모로 24시간 운영하며, 올림픽주경기장 리모델링 공사로 이용 가능 면수가 줄어 있습니다. 평상시 소형 5분당 200원, 프로야구·대형행사일에는 선불 6,000원(감면 미적용) 안내가 있습니다. 행사일에는 대중교통을 권장합니다.",
    "hours": "경기·공연 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "02-2240-8800 (주차 02-2240-8876)",
    "homepage": "https://stadium.seoul.go.kr/reserve/jamsil",
    "summary": [
      "잠실종합운동장은 서울 송파구 잠실동에 있는 복합 체육 시설입니다. 올림픽주경기장(64,623석), 잠실야구장(24,411석), 실내체육관(11,032석) 등이 한 부지에 모여 1988 서울올림픽 개·폐회식과 육상 경기를 치렀습니다.",
      "2호선·9호선 종합운동장역이 지나지만 시설별로 가까운 출구와 도보 거리가 다릅니다. 티켓에 적힌 시설 이름(주경기장·야구장·실내체육관)을 먼저 확인하세요."
    ],
    "highlights": [
      "올림픽주경기장·잠실야구장·실내체육관 등 복합 시설",
      "1988 서울올림픽 개·폐회식 무대",
      "2호선·9호선 종합운동장역",
      "시설별 출구·도보 거리가 다름"
    ],
    "nearby": "석촌호수, 롯데월드타워, 잠실한강공원, 아시아공원이 가깝습니다.",
    "tips": "올림픽주경기장은 리모델링 공사로 대관이 제한될 수 있습니다. 방문 전 서울시 체육시설관리사업소 공지를 확인하세요.",
    "note": "올림픽주경기장은 리모델링 공사로 대관이 제한될 수 있습니다. 방문 전 서울시 체육시설관리사업소 공지를 확인하세요.",
    "faq": [
      {
        "q": "잠실종합운동장 지하철 출구는 어디로 나가야 하나요?",
        "a": "주경기장은 2호선 종합운동장역 6·7번 출구(약 600m), 실내체육관은 9호선 종합운동장역 9번 출구(약 600m)가 가깝습니다. 티켓의 시설 이름을 먼저 확인하세요."
      },
      {
        "q": "주차요금은 얼마인가요?",
        "a": "평상시 소형 5분당 200원, 프로야구·대형행사일에는 선불 소형 6,000원이 적용됩니다. 행사일에는 대중교통을 권장합니다."
      }
    ],
    "en": {
      "summary": "Jamsil Sports Complex includes the Seoul Olympic Stadium (64,623 seats), Jamsil Baseball Stadium and the indoor gymnasium. Use Sports Complex Station on Line 2 (Exits 6-7) or Line 9 (Exit 9) depending on the venue."
    },
    "source": "서울특별시 체육시설관리사업소 공식 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/jamsil-sports-complex.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoul Jamsil Main Stadium.jpg’ (CC0, Jeong seolah)",
    "qrPng": "/hotspots/qr/jamsil-sports-complex.png",
    "qrSvg": "/hotspots/qr/jamsil-sports-complex.svg",
    "typeGroup": "공연장"
  },
  {
    "no": 4,
    "slug": "seoul-world-cup-stadium",
    "name": "서울월드컵경기장",
    "nameEn": "Seoul World Cup Stadium",
    "region": "서울 마포",
    "regionEn": "Mapo, Seoul",
    "regionGroup": "서울",
    "typeLabel": "경기장·공연장",
    "tagline": "2002 월드컵 무대, 66,704석 규모의 서울 대표 축구 전용 경기장",
    "address": "서울특별시 마포구 월드컵로 240 (성산동)",
    "lat": 37.568302,
    "lng": 126.897248,
    "transit": "지하철 6호선 월드컵경기장역 2번 출구에서 가장 빠릅니다. 월드컵경기장 서측 정류장(710·7019·7715번 등)도 가깝습니다.",
    "parking": "경기장 주차장 528구획과 홈플러스 주차장 767구획(별도 운영)이 있습니다. 이용 시설에 따라 감면이 달라지며, 대형 행사일에는 혼잡합니다.",
    "hours": "경기·공연 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "02-2128-2002",
    "homepage": "https://www.sisul.or.kr/open_content/worldcup/",
    "summary": [
      "서울월드컵경기장은 2002 한일월드컵을 위해 지어진 서울 마포구 상암동의 축구 전용 경기장입니다. 총 관람석 66,704석 규모로 FC서울의 홈구장이며 대형 콘서트와 각종 행사도 열립니다.",
      "6호선 월드컵경기장역 2번 출구에서 가장 빠르게 닿고, 경기장 주차장 528구획 외에 인근 홈플러스 주차장(767구획)도 이용할 수 있습니다. 월드컵공원·하늘공원·DMC와 이어집니다."
    ],
    "highlights": [
      "총 관람석 66,704석",
      "2002 한일월드컵 개최 경기장",
      "6호선 월드컵경기장역 2번 출구",
      "축구·콘서트 등 대형 행사 개최"
    ],
    "nearby": "월드컵공원(하늘공원·노을공원), 디지털미디어시티(DMC), 상암 카페거리가 가깝습니다.",
    "tips": "대형 경기·공연일에는 주차장이 금방 찹니다. 6호선 월드컵경기장역 2번 출구 이용이 가장 편합니다.",
    "faq": [
      {
        "q": "서울월드컵경기장은 어느 지하철역에서 가까운가요?",
        "a": "6호선 월드컵경기장역 2번 출구가 가장 가깝습니다."
      },
      {
        "q": "수용 인원은 몇 명인가요?",
        "a": "총 관람석 66,704석 규모입니다(귀빈석·언론보도석·스카이박스 포함)."
      }
    ],
    "en": {
      "summary": "Seoul World Cup Stadium, built for the 2002 FIFA World Cup, seats 66,704 and hosts football matches and huge concerts. World Cup Stadium Station Exit 2 on Line 6 is the closest subway exit."
    },
    "source": "서울시설공단 서울월드컵경기장 공식 홈페이지, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/seoul-world-cup-stadium.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoul World Cup Stadium 01.jpg’ (CC BY-SA 4.0, Exj)",
    "qrPng": "/hotspots/qr/seoul-world-cup-stadium.png",
    "qrSvg": "/hotspots/qr/seoul-world-cup-stadium.svg",
    "typeGroup": "공연장"
  },
  {
    "no": 5,
    "slug": "inspire-arena",
    "name": "인스파이어 아레나",
    "nameEn": "Inspire Arena",
    "region": "인천 영종",
    "regionEn": "Yeongjong, Incheon",
    "regionGroup": "인천",
    "typeLabel": "콘서트장",
    "tagline": "15,000석 규모, 인천공항 옆 인스파이어 리조트의 다목적 실내 공연장",
    "address": "인천광역시 영종구 공항문화로 127 (운서동)",
    "lat": 37.466781,
    "lng": 126.390642,
    "transit": "인천공항철도 공항화물청사역 2번 출구 앞에서 인스파이어 아레나 전용 무료 셔틀버스가 공연 시작 5시간 전부터 운행합니다. 공연 종료 후에는 인천공항 제2여객터미널행 셔틀버스가 운행(최종 막차 23:30)합니다. 인천공항 제1·2터미널과 호텔을 잇는 셔틀버스도 있습니다.",
    "parking": "리조트 주차장은 약 3,400대 규모입니다. 최초 10분 무료, 이후 10분당 2,000원, 1일 최대 48,000원입니다. 공연일에는 혼잡하니 셔틀버스를 권장합니다.",
    "hours": "공연·행사 일정에 따라 다릅니다",
    "closed": "공연 일정에 따라 다름",
    "phone": "032-588-6721 (대관 문의)",
    "homepage": "https://www.inspireresorts.com/ko/about-us/getting-here",
    "summary": [
      "인스파이어 아레나는 인천 영종도 인스파이어 엔터테인먼트 리조트 안에 있는 수용인원 15,000명 규모의 다목적 실내 공연장입니다. 세계적인 팝 아티스트 내한 공연과 K팝 콘서트가 열리는 대형 아레나입니다.",
      "인천국제공항 제2터미널에서 차로 약 10분 거리이고, 공연일에는 공항화물청사역 2번 출구에서 아레나까지 무료 순환 셔틀버스가 운행합니다. 공연 종료 후에는 제2여객터미널 방향 셔틀(최종 막차 23:30)이 운영됩니다."
    ],
    "highlights": [
      "수용인원 15,000명 규모의 다목적 실내 공연장",
      "인천공항 2터미널에서 차로 약 10분",
      "공연일 무료 셔틀버스 운행",
      "인스파이어 리조트·호텔 연계"
    ],
    "nearby": "인천공항 제1·2여객터미널, 인스파이어 리조트, 영종도 해안 산책로가 가깝습니다.",
    "tips": "셔틀버스 운행 시간표와 주차 할인은 공연마다 다를 수 있습니다. 공연 종료 후 셔틀 탑승 대기가 30분 이상 길어질 수 있어 시간 여유를 두세요.",
    "note": "공연일 아레나 셔틀버스 운행 시간표는 공연마다 달라질 수 있습니다. 인스파이어 공식 안내를 확인하세요.",
    "faq": [
      {
        "q": "인스파이어 아레나는 어떻게 가나요?",
        "a": "공항철도 공항화물청사역 2번 출구 앞에서 공연 시작 5시간 전부터 무료 셔틀버스가 운행합니다. 인천공항 제1·2터미널행 셔틀도 있습니다."
      },
      {
        "q": "주차 요금은 얼마인가요?",
        "a": "최초 10분 무료, 이후 10분당 2,000원, 1일 최대 48,000원입니다(약 3,400대 규모)."
      }
    ],
    "en": {
      "summary": "Inspire Arena is a 15,000-capacity indoor concert arena at Inspire Entertainment Resort on Yeongjong Island, about 10 minutes from Incheon Airport Terminal 2. Free event shuttles run from Airport Cargo Terminal Station Exit 2."
    },
    "source": "인천광역시 유니크베뉴·인스파이어 공식 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/inspire-arena.jpg",
    "imageCredit": "위키미디어 공용 ‘Inspire Arena.jpg’ (CC BY 4.0, LittleT889)",
    "qrPng": "/hotspots/qr/inspire-arena.png",
    "qrSvg": "/hotspots/qr/inspire-arena.svg",
    "typeGroup": "콘서트장"
  },
  {
    "no": 6,
    "slug": "sejong-center",
    "name": "세종문화회관",
    "nameEn": "Sejong Center for the Performing Arts",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "regionGroup": "서울",
    "typeLabel": "공연장",
    "tagline": "광화문광장 옆 서울 대표 공연장, 대극장 3,022석",
    "address": "서울특별시 종로구 세종대로 175 (세종로)",
    "lat": 37.572611,
    "lng": 126.975603,
    "transit": "지하철 5호선 광화문역 1·8번 또는 7번 출구에서 약 200m, 3호선 경복궁역 6번 출구 세종대로 방향, 1호선 종각역 1번 출구에서 약 350m입니다.",
    "parking": "세종로 공영주차장(세종로 79-10, 24시간)을 이용합니다. 공연 관람객은 티켓 바코드·QR로 4시간권 8,000원 할인이 되며(입차 95분 후부터), 높이 1.8m 이상 차량은 입차할 수 없습니다. 평일에는 차량 5부제가 시행될 수 있습니다.",
    "hours": "공연 일정에 따라 다릅니다(문의 09:00~20:00)",
    "closed": "공연 일정에 따라 다름",
    "phone": "02-399-1000",
    "homepage": "https://www.sejongpac.or.kr/",
    "summary": [
      "세종문화회관은 광화문광장 옆에 있는 서울 대표 공연장입니다. 세종대극장(3,022석)을 비롯해 세종M씨어터(약 609석), 세종S씨어터(300여 석) 등 여러 공연장이 뮤지컬·오페라·콘서트·연극을 선보입니다.",
      "5호선 광화문역 1·8번 출구에서 건물과 바로 이어져 가장 편합니다. 공연 관람객 주차 할인은 세종로 공영주차장에서만 4시간권 8,000원으로 받을 수 있습니다."
    ],
    "highlights": [
      "세종대극장 3,022석(1층 1,030·2층 964·3층 1,028)",
      "세종M씨어터·S씨어터 등 부속 공연장",
      "5호선 광화문역 1·8번 출구 연결",
      "광화문광장·경복궁 도보권"
    ],
    "nearby": "광화문광장, 경복궁, 청와대, 인사동, 북촌이 가깝습니다.",
    "tips": "광화문광장 행사 시 주변 도로가 통제될 수 있습니다. 평일에는 세종로 공영주차장 승용차 5부제가 시행될 수 있어 출발 전 확인하세요.",
    "faq": [
      {
        "q": "세종대극장 좌석 수는 몇 석인가요?",
        "a": "장애인석 20석을 포함해 3,022석입니다(1층 1,030석·2층 964석·3층 1,028석)."
      },
      {
        "q": "주차 할인은 어떻게 받나요?",
        "a": "세종로 공영주차장에서 공연 티켓의 바코드·QR을 무인정산기에 대면 4시간권 8,000원으로 정산됩니다(입차 95분 후부터)."
      }
    ],
    "en": {
      "summary": "The Sejong Center for the Performing Arts beside Gwanghwamun Square has the 3,022-seat Grand Theater plus smaller theaters for musicals, opera and concerts. Gwanghwamun Station exits 1 and 8 on Line 5 connect directly."
    },
    "source": "세종문화회관 공식 홈페이지·세종로 공영주차장 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/sejong-center.jpg",
    "imageCredit": "위키미디어 공용 ‘Night view of the Sejong Center in May 2025.jpg’ (CC0, DtSeoul)",
    "qrPng": "/hotspots/qr/sejong-center.png",
    "qrSvg": "/hotspots/qr/sejong-center.svg",
    "typeGroup": "공연장"
  },
  {
    "no": 7,
    "slug": "seoul-arts-center",
    "name": "예술의전당",
    "nameEn": "Seoul Arts Center",
    "region": "서울 서초",
    "regionEn": "Seocho, Seoul",
    "regionGroup": "서울",
    "typeLabel": "공연장",
    "tagline": "콘서트홀 2,505석·오페라극장 등이 모인 국내 대표 복합 예술 공간",
    "address": "서울특별시 서초구 남부순환로 2406 (서초동)",
    "lat": 37.480645,
    "lng": 127.01356,
    "transit": "지하철 3호선 남부터미널역 5번 출구에서 도보 약 5~10분, 마을버스 서초22번을 이용합니다. 2호선 서초역 3번 출구에서 서초11번, 4호선 사당역 1번 출구에서 서초17번을 이용할 수 있습니다.",
    "parking": "음악당 주차장 약 611대, 오페라 주차장 약 699대가 있습니다. 일반요금 10분당 1,000원이며 공연 관객은 5시간 6,000원(주말·공휴일 9,000원) 정액제를 운영합니다. 주말·공휴일에는 상시 만차에 가까워 대중교통을 권장합니다.",
    "hours": "공연·전시 일정에 따라 다릅니다",
    "closed": "공연 일정에 따라 다름(콜센터 월요일 휴무)",
    "phone": "02-580-1300 / 1668-1352",
    "homepage": "https://www.sac.or.kr/",
    "summary": [
      "예술의전당은 서울 서초구 남부순환로에 자리한 국내 대표 복합 예술 공간입니다. 콘서트홀(2,505석), IBK기업은행챔버홀(600석), 오페라극장, 한가람미술관, 서울서예박물관 등이 한 부지에 모여 있습니다.",
      "국내 최초의 콘서트 전용홀인 콘서트홀은 클래식 공연의 명소이고, 오페라극장은 대형 오페라·발레·뮤지컬 무대가 오릅니다. 3호선 남부터미널역 5번 출구에서 도보 5~10분 거리입니다."
    ],
    "highlights": [
      "콘서트홀 2,505석·IBK기업은행챔버홀 600석",
      "오페라극장·한가람미술관 등 복합 시설",
      "3호선 남부터미널역 5번 출구 도보권",
      "공연 관객 주차 정액 할인"
    ],
    "nearby": "서리풀공원, 남부터미널, 한가람미술관이 가깝습니다.",
    "tips": "주말·공휴일에는 주차장이 상시 만차에 가깝습니다. 대중교통(남부터미널역 5번 출구 + 서초22번 마을버스)을 권장합니다.",
    "faq": [
      {
        "q": "콘서트홀 좌석 수는 몇 석인가요?",
        "a": "총 2,505석(일반판매석 2,481석, 휠체어석 24석)입니다."
      },
      {
        "q": "주차 요금은 얼마인가요?",
        "a": "일반요금 10분당 1,000원이고, 공연 관객은 5시간 6,000원(주말·공휴일 9,000원) 정액제가 적용됩니다."
      }
    ],
    "en": {
      "summary": "Seoul Arts Center hosts the 2,505-seat Concert Hall, the Opera House and Hangaram Art Museum on one campus in Seocho. Nambu Bus Terminal Station Exit 5 on Line 3 is a 5-10 minute walk."
    },
    "source": "예술의전당 공식 홈페이지(오시는 길·주차안내·객석안내), 2026-12-21 확인",
    "cover": "/hotspots/img/venues/seoul-arts-center.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoul Arts Center 04.JPG’ (CC BY-SA 3.0, User:Piotrus)",
    "qrPng": "/hotspots/qr/seoul-arts-center.png",
    "qrSvg": "/hotspots/qr/seoul-arts-center.svg",
    "typeGroup": "공연장"
  },
  {
    "no": 8,
    "slug": "incheon-asiad-stadium",
    "name": "인천아시아드주경기장",
    "nameEn": "Incheon Asiad Main Stadium",
    "region": "인천 서해",
    "regionEn": "Seohae, Incheon",
    "regionGroup": "인천",
    "typeLabel": "경기장",
    "tagline": "2014 아시안게임 주경기장, 29,376석 규모 육상·축구 경기장",
    "address": "인천광역시 서해구 봉수대로 806 (연희동 378)",
    "lat": 37.548043,
    "lng": 126.667703,
    "transit": "인천 2호선 아시아드경기장역 또는 서해구청역에서 도보 약 20분입니다. 인천아시아드주경기장(동문) 정류장에 3-2·71·8801번 버스, 우성아파트 정류장에 17-1·111·302번 버스가 정차합니다.",
    "parking": "주차장 1,967면(장애인 67·대형 74면 포함) 규모로 넉넉합니다.",
    "hours": "경기·행사 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "032-456-2100",
    "homepage": "https://www.insiseol.or.kr/sport/asiad/introduce/location.jsp",
    "summary": [
      "인천아시아드주경기장은 2014 인천 아시안게임의 주경기장으로 지어진 인천 서해구 연희동의 육상·축구 경기장입니다. 29,376석 규모에 축구장과 공인 1종 육상 트랙을 갖췄고, 보조경기장(5,034석)과 테니스장·크리켓경기장이 함께 있습니다.",
      "인천 2호선 아시아드경기장역·서해구청역에서 도보 약 20분이며, 주차장이 1,967면으로 넉넉해 차로 오기에도 편리합니다. 인천 시립 공공체육시설로 각종 경기·행사가 열립니다."
    ],
    "highlights": [
      "주경기장 29,376석·보조경기장 5,034석",
      "2014 인천아시안게임 개·폐회식 무대",
      "주차 1,967면",
      "인천2호선 아시아드경기장역 도보 20분"
    ],
    "nearby": "인천아시아드주경기장 보조경기장, 청라국제도시, 인천 드림파크가 가깝습니다.",
    "tips": "행사일에는 대중교통 이용이 편하며, 아시아드경기장역에서 경기장까지는 도보 20분 거리입니다.",
    "faq": [
      {
        "q": "인천아시아드주경기장 수용인원은 몇 명인가요?",
        "a": "주경기장 29,376석 규모입니다(2014년 건립)."
      },
      {
        "q": "주차장은 몇 면인가요?",
        "a": "장애인 67면·대형 74면을 포함해 1,967면입니다."
      }
    ],
    "en": {
      "summary": "Incheon Asiad Main Stadium, built for the 2014 Asian Games, has 29,376 seats, an athletics track and 1,967 parking spaces. Asiad Stadium Station on Incheon Line 2 is about a 20-minute walk."
    },
    "source": "인천시설공단 인천아시아드주경기장 공식 홈페이지·인천광역시 체육 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/incheon-asiad-stadium.jpg",
    "imageCredit": "위키미디어 공용 ‘Incheon Asiad Main Stadium.jpg’ (CC BY 2.0, Republic of Korea)",
    "qrPng": "/hotspots/qr/incheon-asiad-stadium.png",
    "qrSvg": "/hotspots/qr/incheon-asiad-stadium.svg",
    "typeGroup": "경기장·돔구장"
  },
  {
    "no": 9,
    "slug": "busan-sajik-stadium",
    "name": "부산사직종합운동장",
    "nameEn": "Busan Sajik Sports Complex (Sajik Baseball Stadium)",
    "region": "부산 동래",
    "regionEn": "Dongnae, Busan",
    "regionGroup": "부산",
    "typeLabel": "경기장",
    "tagline": "롯데 자이언츠 홈구장 사직야구장과 실내체육관이 있는 복합 체육 시설",
    "address": "부산광역시 동래구 사직로 45 (사직동)",
    "lat": 35.194192,
    "lng": 129.061484,
    "transit": "부산 3호선 종합운동장역 11번 출구에서 도보 약 1분, 사직역 1번 출구에서 도보 약 13분입니다.",
    "parking": "종합운동장 부설주차장(사직야구장·실내체육관 공용)이 24시간 운영합니다. 최초 10분 무료, 이후 10분당 200원, 1일 최대 5,000원(소형)입니다.",
    "hours": "경기·공연 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "051-504-8001",
    "homepage": "https://www.busan.go.kr/stadium/index",
    "summary": [
      "부산사직종합운동장은 부산 동래구 사직동에 있는 복합 체육 시설입니다. 사직야구장(약 2.2만석)과 실내체육관, 수영장, 보조경기장 등이 모여 프로야구·농구 경기와 공연이 열립니다.",
      "부산 3호선 종합운동장역 11번 출구에서 도보 약 1분이면 도착하고, 부설주차장은 24시간 운영에 1일 최대 5,000원으로 저렴합니다. 경기일에는 그래도 대중교통이 편합니다."
    ],
    "highlights": [
      "사직야구장·실내체육관·수영장 복합 시설",
      "3호선 종합운동장역 11번 출구 도보 1분",
      "주차 1일 최대 5,000원",
      "부산 연고 프로야구·농구 홈구장"
    ],
    "nearby": "사직공원, 사직실내체육관, 부산종합운동장 야구장이 가깝습니다.",
    "tips": "야구 경기일에는 경기장 주변이 매우 혼잡합니다. 3호선 종합운동장역 11번 출구에서 도보 1분이 가장 빠릅니다.",
    "faq": [
      {
        "q": "사직야구장은 어떻게 가나요?",
        "a": "부산 3호선 종합운동장역 11번 출구에서 도보 약 1분, 사직역 1번 출구에서 도보 약 13분입니다."
      },
      {
        "q": "주차 요금은 얼마인가요?",
        "a": "종합운동장 부설주차장은 최초 10분 무료, 이후 10분당 200원, 1일 최대 5,000원(소형)입니다."
      }
    ],
    "en": {
      "summary": "Busan Sajik Sports Complex includes Sajik Baseball Stadium and the indoor gymnasium in Dongnae-gu. Sports Complex Station Exit 11 on Busan Line 3 is about a 1-minute walk."
    },
    "source": "부산광역시 사직종합운동장 안내·부산시설공단 주차 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/busan-sajik-stadium.jpg",
    "imageCredit": "위키미디어 공용 ‘Busan Sajik Stadium 20080706.JPG’ (CC BY-SA 3.0, Cheolstar)",
    "qrPng": "/hotspots/qr/busan-sajik-stadium.png",
    "qrSvg": "/hotspots/qr/busan-sajik-stadium.svg",
    "typeGroup": "경기장·돔구장"
  },
  {
    "no": 10,
    "slug": "daejeon-world-cup-stadium",
    "name": "대전월드컵경기장",
    "nameEn": "Daejeon World Cup Stadium",
    "region": "대전 유성",
    "regionEn": "Yuseong, Daejeon",
    "regionGroup": "대전",
    "typeLabel": "경기장",
    "tagline": "2002 월드컵 8강 무대, 40,903석 규모 축구 전용 경기장",
    "address": "대전광역시 유성구 월드컵대로 32 (노은동)",
    "lat": 36.365253,
    "lng": 127.325107,
    "transit": "대전 1호선 월드컵경기장역에서 내리면 경기장이 가깝습니다. 서울 6호선에도 같은 이름의 역이 있으니 ‘대전’을 붙여 확인하세요.",
    "parking": "대전월드컵경기장 부설주차장을 운영합니다(유료). 최초 2시간 무료, 이후 15분당 600원, 1일 주차권 5,000원 안내가 있습니다(프로축구 경기일 1일 주차권 적용 불가).",
    "hours": "경기·행사 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "042-824-2002",
    "homepage": "https://www.dhcfc.kr/",
    "summary": [
      "대전월드컵경기장은 2002 한일월드컵을 위해 지어진 대전 유성구 노은동의 축구 전용 경기장입니다. 수용인원 42,000명, 좌석수 40,903석 규모로 2002 월드컵 8강 대한민국-스페인전의 무대가 됐습니다.",
      "대전 1호선 월드컵경기장역이 가까워 지하철로 찾기 쉽습니다. 현재 대전하나시티즌의 홈구장으로 쓰이며 국가대표 경기와 각종 공연도 열립니다."
    ],
    "highlights": [
      "수용인원 42,000명·좌석수 40,903석",
      "2002 월드컵 8강 개최 경기장",
      "대전 1호선 월드컵경기장역",
      "대전하나시티즌 홈구장"
    ],
    "nearby": "노은농수산물도매시장, 노은역, 유성온천이 가깝습니다.",
    "tips": "대전하나시티즌 홈경기일에는 1일 주차권이 적용되지 않으니 주차 요금표를 확인하세요. 서울 6호선의 월드컵경기장역과 이름이 같아 지도 검색 시 ‘대전’을 꼭 붙이세요.",
    "faq": [
      {
        "q": "대전월드컵경기장 좌석 수는 몇 석인가요?",
        "a": "40,903석(수용인원 42,000명) 규모입니다."
      },
      {
        "q": "주차 요금은 얼마인가요?",
        "a": "최초 2시간 무료, 이후 15분당 600원이며 1일 주차권은 5,000원입니다. 프로축구 경기일에는 1일 주차권이 적용되지 않습니다."
      }
    ],
    "en": {
      "summary": "Daejeon World Cup Stadium, a 2002 FIFA World Cup venue with 40,903 seats, is home to Daejeon Hana Citizen. Daejeon Line 1 World Cup Stadium Station is right nearby."
    },
    "source": "대전광역시청 시설 안내·대전하나시티즌 공식 홈페이지, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/daejeon-world-cup-stadium.jpg",
    "imageCredit": "위키미디어 공용 ‘Daejeon World Cup Stadium.JPG’ (CC BY-SA 3.0, 사용자:주전자)",
    "qrPng": "/hotspots/qr/daejeon-world-cup-stadium.png",
    "qrSvg": "/hotspots/qr/daejeon-world-cup-stadium.svg",
    "typeGroup": "경기장·돔구장"
  },
  {
    "no": 11,
    "slug": "suwon-world-cup-stadium",
    "name": "수원월드컵경기장",
    "nameEn": "Suwon World Cup Stadium",
    "region": "경기 수원",
    "regionEn": "Suwon, Gyeonggi",
    "regionGroup": "경기",
    "typeLabel": "경기장",
    "tagline": "42,542석 규모, 2,057면 주차장을 갖춘 경기 대표 축구 전용 경기장",
    "address": "경기도 수원시 팔달구 월드컵로 310 (우만동)",
    "lat": 37.286408,
    "lng": 127.036805,
    "transit": "수원역 등 철도·전철역에서 버스로 약 20분대입니다. 서울 사당역에서 7000·7001번, 강남역·양재역에서 3007번, 잠실역에서 1007번 버스로 올 수 있습니다.",
    "parking": "부설주차장 P1~P12 총 2,057면이 24시간 운영합니다. 승용차 30분 600원·이후 10분당 300원·1일 7,000원, 10분 이내 출차는 무료입니다. 축구경기·행사 시에는 시작 3시간 전부터 승용차 3,000원 정액이 적용됩니다.",
    "hours": "경기·행사 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "031-259-2084",
    "homepage": "https://suwonworldcup.gg.go.kr/",
    "summary": [
      "수원월드컵경기장은 2002 한일월드컵을 위해 지어진 경기도 수원시 팔달구 우만동의 축구 전용 경기장입니다. 수용능력 42,542석 규모로 수원의 프로축구 홈구장이며 콘서트 등 대형 행사도 열립니다.",
      "부설주차장이 P1~P12 총 2,057면으로 넉넉해 차로 오기 편하고, 동수원IC와 가까워 수도권 각지에서 접근하기 좋습니다. 서울 강남·사당·잠실에서 광역버스도 운행됩니다."
    ],
    "highlights": [
      "수용능력 42,542석",
      "부설주차장 2,057면",
      "수원 프로축구 홈구장",
      "동수원IC 인접·광역버스 운행"
    ],
    "nearby": "수원화성, 광교공원, 아주대학교가 가깝습니다.",
    "tips": "축구경기·행사일에는 오전부터 주차장이 붐빕니다. 정액 주차(승용차 3,000원)는 행사 시작 3시간 전부터 적용됩니다.",
    "faq": [
      {
        "q": "수원월드컵경기장 주차장은 몇 면인가요?",
        "a": "P1~P12 총 2,057면이며 24시간 운영합니다."
      },
      {
        "q": "서울에서 대중교통으로 어떻게 가나요?",
        "a": "사당역에서 7000·7001번, 강남역·양재역에서 3007번, 잠실역에서 1007번 버스를 이용할 수 있습니다."
      }
    ],
    "en": {
      "summary": "Suwon World Cup Stadium seats 42,542 and has 2,057 parking spaces right on site. It is a 2002 FIFA World Cup venue and current home of Suwon's professional football clubs."
    },
    "source": "경기도수원월드컵경기장관리재단 공식 홈페이지, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/suwon-world-cup-stadium.jpg",
    "imageCredit": "위키미디어 공용 ‘20121003 Suwon vs Seoul.jpg’ (CC BY-SA 3.0, 본인)",
    "qrPng": "/hotspots/qr/suwon-world-cup-stadium.png",
    "qrSvg": "/hotspots/qr/suwon-world-cup-stadium.svg",
    "typeGroup": "경기장·돔구장"
  },
  {
    "no": 12,
    "slug": "gwangju-world-cup-stadium",
    "name": "광주월드컵경기장",
    "nameEn": "Gwangju World Cup Stadium",
    "region": "광주 서구",
    "regionEn": "Seo-gu, Gwangju",
    "regionGroup": "광주",
    "typeLabel": "경기장",
    "tagline": "2002 월드컵 4강 신화의 무대, 40,245석 규모 경기장",
    "address": "광주광역시 서구 금화로 240 (풍암동)",
    "lat": 35.133771,
    "lng": 126.875004,
    "transit": "광주 도시철도 1호선 월드컵경기장역 1번 출구에서 도보권입니다. '월드컵경기장' 정류장에 06·16·20·20-1·26·급행06번 버스가 정차합니다.",
    "parking": "주차장 2,132면이 있으며 롯데마트 월드컵점 주차장도 함께 이용할 수 있습니다.",
    "hours": "경기·행사 일정에 따라 다릅니다",
    "closed": "경기·행사 일정에 따라 다름",
    "phone": "062-604-2612 (대관 문의)",
    "homepage": "https://www.gwangjufc.com/fc/stadium.php",
    "summary": [
      "광주월드컵경기장은 2002 한일월드컵을 위해 지어진 광주 서구 풍암동의 경기장입니다. 좌석 40,245석·수용인원 40,000명 규모로, 2002 월드컵 4강 대한민국-스페인전이 열린 ‘4강 신화’의 무대입니다.",
      "광주 도시철도 1호선 월드컵경기장역에서 도보권이고 주차장이 2,132면으로 넉넉합니다. 광주FC의 홈구장으로 프로축구 경기와 콘서트 등이 열립니다."
    ],
    "highlights": [
      "좌석 40,245석·수용 40,000명",
      "2002 한일월드컵 4강 경기 무대",
      "주차 2,132면",
      "광주 1호선 월드컵경기장역 도보권"
    ],
    "nearby": "풍암호수공원, 광주 기아 챔피언스 필드, 상무지구가 가깝습니다.",
    "tips": "경기일에는 풍암호수공원 방향 도로가 혼잡합니다. 도시철도 1호선 월드컵경기장역 1번 출구 이용이 편합니다.",
    "faq": [
      {
        "q": "광주월드컵경기장 좌석 수는 몇 석인가요?",
        "a": "40,245석(수용인원 40,000명) 규모입니다."
      },
      {
        "q": "주차장은 몇 면인가요?",
        "a": "주차장 2,132면이 있으며 롯데마트 월드컵점 주차장도 이용할 수 있습니다."
      }
    ],
    "en": {
      "summary": "Gwangju World Cup Stadium, a 2002 FIFA World Cup venue with 40,245 seats, was the stage for Korea's quarter-final against Spain. Gwangju Metro Line 1 World Cup Stadium Station is a short walk away."
    },
    "source": "광주FC 공식 홈페이지·광주스포츠정보시스템 시설현황, 2026-12-21 확인",
    "cover": "/hotspots/img/venues/gwangju-world-cup-stadium.jpg",
    "imageCredit": "위키미디어 공용 ‘Gwangju World Cup Stadium.jpg’ (CC BY 2.0, Michael Howe-Ely)",
    "qrPng": "/hotspots/qr/gwangju-world-cup-stadium.png",
    "qrSvg": "/hotspots/qr/gwangju-world-cup-stadium.svg",
    "typeGroup": "경기장·돔구장"
  }
];

export function venueBySlug(slug: string): PlaceGuide | undefined {
  return venueGuides.find((guide) => guide.slug === slug);
}

export function venuePath(slug: string): string {
  return `/venues/${slug}/`;
}

export function venuePathEn(slug: string): string {
  return `/en/venues/${slug}/`;
}
