/**
 * 서울·전국 대표 핫플 거리 가이드 (12곳).
 *
 * - 위치·주소·교통·주차·운영시간·문의·홈페이지는 운영기관·지자체·공공 관광 안내를 2026-12-21 확인해 정리했습니다.
 * - 변동 가능한 운영시간·휴무·요금은 점포/일정에 따라 다르며, 방문 전 공식 안내를 확인해야 합니다.
 * - 확인되지 않은 항목은 지어내지 않고 "공식 안내 확인"으로 적습니다.
 */
import type { PlaceGuide } from "@/data/place-guide";

export const hotspotGuides: readonly PlaceGuide[] = [
  {
    "no": 1,
    "slug": "seongsu-yeonmujang-gil",
    "name": "성수동 연무장길",
    "nameEn": "Yeonmujang-gil, Seongsu-dong",
    "region": "서울 성동",
    "regionEn": "Seongdong, Seoul",
    "regionGroup": "서울",
    "typeLabel": "카페·산책",
    "tagline": "붉은 벽돌 공장을 개조한 카페·편집숍·팝업의 거리",
    "address": "서울특별시 성동구 연무장길 1 일대 (성수동2가)",
    "lat": 37.541176,
    "lng": 127.059527,
    "transit": "지하철 2호선 성수역 3번 출구에서 도보 약 7~10분(약 530m)입니다.",
    "parking": "골목 안에 전용 주차장이 거의 없습니다. 인근 민영 주차장을 미리 확인하고 대중교통을 권장합니다.",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "02-120 (서울 다산콜센터)",
    "homepage": "https://korean.visitseoul.net/area/Yeonmujang-gil/KOP7u7jrk",
    "summary": [
      "성수동 연무장길은 제화·봉제 공장이 밀집했던 성수동 산업 골목이 카페·갤러리·편집숍·팝업스토어의 거리로 변한 곳입니다. 붉은 벽돌 창고를 개조한 복합문화공간 대림창고가 상징적이며, 글로벌 브랜드 팝업이 한 달 단위로 바뀌며 젊은 층의 성지로 자리 잡았습니다.",
      "2호선 성수역 3번 출구에서 도보 7~10분 거리이고, 서울숲까지 도보 15~20분입니다. 평일 오전에는 한적하게 카페를 즐기기 좋고 주말 오후에는 거리가 가장 활기찹니다."
    ],
    "highlights": [
      "대림창고로 대표되는 붉은 벽돌 창고 재생 공간",
      "글로벌 브랜드 팝업스토어가 자주 열림",
      "카페·갤러리·편집숍 밀집",
      "서울숲까지 도보 15~20분"
    ],
    "nearby": "서울숲, 성수동 카페거리, 뚝섬한강공원이 가깝습니다.",
    "tips": "팝업스토어 일정은 수시로 바뀌니 방문 전 브랜드 공식 채널에서 확인하세요. 주말 오후에는 인기 매장에 대기가 생깁니다.",
    "faq": [
      {
        "q": "성수 연무장길은 어떻게 가나요?",
        "a": "지하철 2호선 성수역 3번 출구에서 도보 약 7~10분입니다."
      },
      {
        "q": "주차할 수 있나요?",
        "a": "골목 안에는 전용 주차장이 거의 없어 인근 민영 주차장을 이용하거나 대중교통을 이용해야 합니다."
      }
    ],
    "en": {
      "summary": "Yeonmujang-gil in Seongsu-dong is a former shoe-factory district turned into a hub of red-brick warehouses, cafes, concept stores and rotating brand pop-ups. Seongsu Station Exit 3 is a 7-10 minute walk."
    },
    "source": "서울관광재단 비짓서울·성동구 관광 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/seongsu-yeonmujang-gil.jpg",
    "imageCredit": "위키미디어 공용 ‘Seoul, Seongdong District, Seongsu (Yeonmujang-gil) H&M.jpg’ (CC BY-SA 4.0, Dr. Thomas Liptak)",
    "qrPng": "/hotspots/qr/seongsu-yeonmujang-gil.png",
    "qrSvg": "/hotspots/qr/seongsu-yeonmujang-gil.svg",
    "typeGroup": "카페·산책"
  },
  {
    "no": 2,
    "slug": "hongdae-yeonnam",
    "name": "홍대·연남동",
    "nameEn": "Hongdae & Yeonnam-dong",
    "region": "서울 마포",
    "regionEn": "Mapo, Seoul",
    "regionGroup": "서울",
    "typeLabel": "카페·산책",
    "tagline": "경의선숲길과 연남동 골목, 서울 대표 젊음의 거리",
    "address": "서울특별시 마포구 어울마당로 일대 · 연남동 경의선숲길 일대",
    "lat": 37.557275,
    "lng": 126.92382,
    "transit": "지하철 2호선·경의중앙선·공항철도 홍대입구역 3번 출구가 경의선숲길(연트럴파크) 시작점입니다. 연남동 구간은 경의선 가좌역에서도 접근할 수 있습니다.",
    "parking": "경의선숲길(공원) 안에는 주차장이 없습니다. 연남2 공영주차장, 동교3 공영주차장 등 인근 공영주차장을 이용하세요.",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "02-120 (서울 다산콜센터)",
    "homepage": "https://parks.seoul.go.kr/content.do?key=2604300008",
    "summary": [
      "홍대와 연남동은 서울 마포구의 대표 젊음의 상권입니다. 홍대입구역 일대는 버스킹과 거리 공연, 클럽·카페·편집숍이 밀집하고, 연남동은 버려진 철길을 공원으로 바꾼 경의선숲길(연트럴파크)을 따라 카페·베이커리·소품샵이 이어집니다.",
      "홍대입구역 3번 출구에서 경의선숲길이 바로 시작되어 연남동까지 약 1.2km 산책로로 이어집니다. 숲길 구간마다 버스킹 공연이 열리고 연남동 골목에는 개성 있는 가게가 많습니다."
    ],
    "highlights": [
      "경의선숲길(연트럴파크) 산책로",
      "홍대 버스킹·거리 공연",
      "연남동 카페·베이커리·편집숍",
      "홍대입구역 3번 출구에서 바로 진입"
    ],
    "nearby": "망원시장, 망리단길, 합정·상수동 카페거리가 가깝습니다.",
    "tips": "주말 저녁에는 거리 공연과 인파가 몰립니다. 경의선숲길 공원 내에는 주차장이 없어 지하철 이용이 편합니다.",
    "faq": [
      {
        "q": "경의선숲길은 어디서 시작하나요?",
        "a": "지하철 2호선·경의중앙선·공항철도 홍대입구역 3번 출구가 연남동 구간 산책로 시작점입니다."
      },
      {
        "q": "주차는 어떻게 하나요?",
        "a": "공원 안에는 주차장이 없고 연남2·동교3 공영주차장 등 인근 공영주차장을 이용해야 합니다."
      }
    ],
    "en": {
      "summary": "Hongdae and Yeonnam-dong form Seoul's classic youth district: busking streets and clubs around Hongik University Station, and the Gyeongui Line Forest Park leading into Yeonnam-dong's cafes and bakeries."
    },
    "source": "서울시 경의선숲길 공원 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/hongdae-yeonnam.jpg",
    "imageCredit": "위키미디어 공용 ‘Eoulmadangro n.jpg’ (CC BY-SA 4.0, Minseong Kim)",
    "qrPng": "/hotspots/qr/hongdae-yeonnam.png",
    "qrSvg": "/hotspots/qr/hongdae-yeonnam.svg",
    "typeGroup": "카페·산책"
  },
  {
    "no": 3,
    "slug": "myeongdong",
    "name": "명동",
    "nameEn": "Myeongdong",
    "region": "서울 중구",
    "regionEn": "Jung-gu, Seoul",
    "regionGroup": "서울",
    "typeLabel": "쇼핑·번화가",
    "tagline": "쇼핑·먹거리·명동성당이 모인 서울 대표 관광 쇼핑 거리",
    "address": "서울특별시 중구 명동길 일대 (명동2가)",
    "lat": 37.560898,
    "lng": 126.986376,
    "transit": "지하철 4호선 명동역 5·6·7·8번 출구에서 바로 이어집니다. 2호선 을지로입구역 6번 출구에서도 도보 약 5분입니다.",
    "parking": "명동성당 주차장, 눈스퀘어·밀리오레 등 쇼핑몰 주차장이 있습니다(유료). 주말에는 만차가 잦아 지하철이 편합니다.",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "02-778-0333 (명동관광정보센터)",
    "homepage": "https://www.junggu.seoul.kr/tour",
    "summary": [
      "명동은 4호선 명동역에서 을지로·롯데백화점 방면으로 이어지는 약 1km의 대표 관광 쇼핑 거리입니다. 화장품·패션 브랜드 매장과 노점, 백화점, 쇼핑몰이 밀집해 있고 명동성당·명동예술극장 같은 문화 명소도 함께 있습니다.",
      "명동역 출구에서 바로 이어지고 남대문시장·을지로·남산과 도보권이라 서울 도심 여행의 중심 거점이 됩니다. 외국인 방문 비중이 높아 안내소와 다국어 간판이 잘 갖춰져 있습니다."
    ],
    "highlights": [
      "명동거리 1km 쇼핑·먹거리 거리",
      "명동성당·명동예술극장",
      "롯데백화점·신세계백화점",
      "남대문시장·을지로·남산과 도보권"
    ],
    "nearby": "남대문시장, 익선동, 동대문디자인플라자, 남산 케이블카가 가깝습니다.",
    "tips": "주말과 저녁에는 거리가 매우 붐빕니다. 모바일 결제·카드가 대부분 되지만 노점은 현금만 받을 수 있습니다.",
    "faq": [
      {
        "q": "명동은 어느 지하철역에서 가까운가요?",
        "a": "4호선 명동역 5·6·7·8번 출구에서 바로 이어지고, 2호선 을지로입구역 6번 출구에서도 도보 약 5분입니다."
      },
      {
        "q": "명동 관광안내는 어디서 받나요?",
        "a": "명동관광정보센터(02-778-0333)를 이용할 수 있습니다."
      }
    ],
    "en": {
      "summary": "Myeongdong is Seoul's best-known shopping street, linking Myeongdong Station (Line 4) with cosmetics brands, street food, department stores, Myeongdong Cathedral and the Myeongdong Theater."
    },
    "source": "서울 중구 문화관광·열린관광 모두의 여행 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/myeongdong.jpg",
    "imageCredit": "위키미디어 공용 ‘Streets in Myeong-dong Seoul.jpg’ (CC BY-SA 4.0, Dquai)",
    "qrPng": "/hotspots/qr/myeongdong.png",
    "qrSvg": "/hotspots/qr/myeongdong.svg",
    "typeGroup": "쇼핑·번화가"
  },
  {
    "no": 4,
    "slug": "itaewon-hannam",
    "name": "이태원·한남동",
    "nameEn": "Itaewon & Hannam-dong",
    "region": "서울 용산",
    "regionEn": "Yongsan, Seoul",
    "regionGroup": "서울",
    "typeLabel": "글로벌·나이트",
    "tagline": "세계 음식과 갤러리·편집숍이 모인 글로벌 거리",
    "address": "서울특별시 용산구 이태원로·녹사평대로·한남동 일대",
    "lat": 37.534503,
    "lng": 126.994371,
    "transit": "지하철 6호선 이태원역 1·3·4번 출구, 녹사평역, 한강진역이 상권 곳곳과 이어집니다. 경리단길은 녹사평역 4번 출구·이태원역 4번 출구에서 도보권입니다.",
    "parking": "한남동 공영주차장(이태원로 224-19, 약 250면), 이태원2동 공영주차장(회나무로 55, 약 112면), 한강진역 공영주차장 등이 있습니다(유료).",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "02-120 (서울 다산콜센터)",
    "homepage": "https://korean.visitseoul.net/area/Itaewon/KOP000245",
    "summary": [
      "이태원·한남동은 서울 용산구에서 세계 각국 음식과 펍, 카페, 갤러리, 편집숍이 모인 글로벌 상권입니다. 이태원 메인 거리와 경리단길·해방촌, 한남동 카페거리·갤러리 거리가 이어져 하루 종일 다른 표정의 골목을 걸을 수 있습니다.",
      "6호선 이태원역·녹사평역·한강진역이 상권 곳곳을 잇고, 리움미술관·국립중앙박물관·남산서울타워도 가까워 미술관과 거리 산책을 함께 묶기 좋습니다."
    ],
    "highlights": [
      "세계 각국 요리·펍 거리",
      "경리단길·해방촌·한남동 카페거리",
      "리움미술관·국립중앙박물관 인접",
      "6호선 이태원역·녹사평역·한강진역"
    ],
    "nearby": "남산서울타워, 리움미술관, 국립중앙박물관, 한강공원이 가깝습니다.",
    "tips": "경리단길과 해방촌은 경사진 골목이 많아 편한 신발이 좋습니다. 주말 저녁에는 인기 식당에 대기가 생깁니다.",
    "faq": [
      {
        "q": "경리단길은 어느 역에서 가까운가요?",
        "a": "6호선 녹사평역 4번 출구 또는 이태원역 4번 출구에서 도보권입니다."
      },
      {
        "q": "주차장이 있나요?",
        "a": "한남동 공영주차장(약 250면), 이태원2동 공영주차장(약 112면) 등이 있습니다(유료)."
      }
    ],
    "en": {
      "summary": "Itaewon and Hannam-dong bring together international restaurants, pubs, galleries and concept stores around Itaewon, Noksapyeong and Hangangjin stations, with Gyeongridan-gil and Haebangchon hillside alleys nearby."
    },
    "source": "서울관광재단 비짓서울·용산구 공영주차장 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/itaewon-hannam.jpg",
    "imageCredit": "위키미디어 공용 ‘Itaewon-ro in 2019.jpg’ (CC BY 4.0, 서울연구원)",
    "qrPng": "/hotspots/qr/itaewon-hannam.png",
    "qrSvg": "/hotspots/qr/itaewon-hannam.svg",
    "typeGroup": "글로벌·나이트"
  },
  {
    "no": 5,
    "slug": "ikseon-dong",
    "name": "익선동 한옥거리",
    "nameEn": "Ikseon-dong Hanok Alley",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "regionGroup": "서울",
    "typeLabel": "한옥·문화",
    "tagline": "1920년대 한옥 골목에 카페·레스토랑·소품샵이 들어선 곳",
    "address": "서울특별시 종로구 돈화문로11가길 17 (익선동)",
    "lat": 37.574358,
    "lng": 126.989776,
    "transit": "지하철 1·3·5호선 종로3가역 4번 출구에서 약 120m, 도보 1~2분입니다.",
    "parking": "골목 안에는 주차할 수 없습니다. 낙원상가 아래 노상 공영주차장(유료, 09~21시)·종묘 공영주차장(도보 약 15분)을 이용합니다. 지하철이 가장 편합니다.",
    "hours": "골목 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "02-120 (서울 다산콜센터)",
    "homepage": "https://korean.visitseoul.net/area/%EC%9D%B5%EC%84%A0%EB%8F%99%ED%95%9C%EC%98%A5%EA%B1%B0%EB%A6%AC/KOP037008",
    "summary": [
      "익선동 한옥거리는 1920년대에 지어진 한옥들이 좁은 골목을 따라 이어진 서울 종로구 익선동의 지역입니다. 한옥을 개조한 카페·레스토랑·바·소품샵이 들어서 옛 골목과 현대적인 감성이 공존하는 공간이 됐습니다.",
      "종로3가역 4번 출구에서 120m, 도보 1~2분이면 골목 입구에 닿습니다. 낮에는 카페와 브런치, 저녁에는 다이닝과 바가 불을 켜고, 종묘·광장시장·인사동과도 이어집니다."
    ],
    "highlights": [
      "1920년대 한옥을 개조한 카페·다이닝",
      "종로3가역 4번 출구 도보 1~2분",
      "낮에는 카페, 밤에는 바·다이닝",
      "종묘·광장시장·인사동 도보권"
    ],
    "nearby": "종묘, 광장시장, 인사동, 낙원상가가 도보권입니다.",
    "tips": "골목이 좁고 주차 공간이 없어 지하철이 가장 편합니다. 주말 저녁에는 인기 식당 대기가 깁니다.",
    "faq": [
      {
        "q": "익선동 한옥거리는 어느 역에서 가까운가요?",
        "a": "1·3·5호선 종로3가역 4번 출구에서 약 120m, 도보 1~2분입니다."
      },
      {
        "q": "주차는 어디에 하나요?",
        "a": "골목 안에는 주차할 수 없어 낙원상가 아래 노상 공영주차장이나 종묘 공영주차장을 이용해야 합니다."
      }
    ],
    "en": {
      "summary": "Ikseon-dong Hanok Alley is a grid of 1920s hanok houses converted into cafes, restaurants, bars and small shops, just 120 metres from Jongno 3-ga Station Exit 4."
    },
    "source": "서울관광재단 비짓서울·서울시설공단 주차 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/ikseon-dong.jpg",
    "imageCredit": "위키미디어 공용 ‘Ikseon-dong 익선동 October 1 2020 10.jpg’ (CC BY-SA 4.0, S h y numis)",
    "qrPng": "/hotspots/qr/ikseon-dong.png",
    "qrSvg": "/hotspots/qr/ikseon-dong.svg",
    "typeGroup": "한옥·문화"
  },
  {
    "no": 6,
    "slug": "bukchon-samcheong",
    "name": "북촌·삼청동",
    "nameEn": "Bukchon Hanok Village & Samcheong-dong",
    "region": "서울 종로",
    "regionEn": "Jongno, Seoul",
    "regionGroup": "서울",
    "typeLabel": "한옥·문화",
    "tagline": "경복궁과 창덕궁 사이, 한옥 골목과 갤러리·카페의 거리",
    "address": "서울특별시 종로구 계동길 37 (북촌문화센터 일대) · 삼청로 일대",
    "lat": 37.582392,
    "lng": 126.985865,
    "transit": "지하철 3호선 안국역 2·3번 출구에서 북촌문화센터까지 도보 약 3~5분입니다. 가회동 방면은 안국역 2번 출구가 가깝습니다.",
    "parking": "마을 안에 전용 주차장이 없습니다. 정독도서관·창덕궁 주변 주차장을 이용하거나 대중교통을 권장합니다.",
    "hours": "북촌 특별관리지역(레드존, 북촌로11길 일대) 관광 가능 매일 10:00~17:00 · 그 외 시간 관광 제한 · 상점별 영업시간 상이",
    "closed": "연중무휴 (북촌문화센터는 월요일 휴관)",
    "phone": "02-2133-1371 (북촌문화센터)",
    "homepage": "https://hanok.seoul.go.kr/front/kor/town/town01.do",
    "summary": [
      "북촌은 경복궁과 창덕궁 사이에 한옥이 밀집한 서울 종로구의 전통 주거지역으로, ‘도심 속의 거리 박물관’으로 불립니다. 8경으로 꼽히는 골목 풍경과 북촌문화센터·전통공예체험관, 삼청동의 갤러리·카페 거리가 이어집니다.",
      "안국역 2·3번 출구에서 도보 3~5분이면 북촌문화센터에 닿습니다. 주민이 사는 생활공간이므로 ‘침묵관광’을 지키고, 북촌로11길 일대 레드존은 10:00~17:00에만 관광할 수 있습니다."
    ],
    "highlights": [
      "북촌 8경과 한옥 골목",
      "삼청동 갤러리·카페 거리",
      "북촌문화센터·전통공예체험관",
      "경복궁·창덕궁·광화문 도보권"
    ],
    "nearby": "경복궁, 창덕궁, 삼청공원, 인사동, 광화문광장이 가깝습니다.",
    "tips": "북촌은 주민이 사는 주거지입니다. 레드존(북촌로11길 일대)은 10:00~17:00에만 관광할 수 있고, 이후 관광하면 과태료 대상이 됩니다. 소음을 줄이고 무단 촬영·출입을 삼가세요.",
    "faq": [
      {
        "q": "북촌한옥마을 관광 가능 시간은 언제인가요?",
        "a": "북촌 특별관리지역(레드존, 북촌로11길 일대)은 매일 10:00~17:00에만 관광할 수 있고 그 외 시간은 관광이 제한됩니다."
      },
      {
        "q": "주차는 어디에 하나요?",
        "a": "마을 안에 전용 주차장이 없어 정독도서관·창덕궁 주변 주차장을 이용하거나 대중교통을 이용해야 합니다."
      }
    ],
    "en": {
      "summary": "Bukchon Hanok Village sits between Gyeongbokgung and Changdeokgung palaces, with traditional hanok alleys, the Bukchon Culture Center and nearby Samcheong-dong galleries and cafes. A red-zone visitor window applies 10:00-17:00."
    },
    "source": "서울관광재단 비짓서울·서울한옥포털·종로구 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/bukchon-samcheong.jpg",
    "imageCredit": "위키미디어 공용 ‘Bukchon Hanok Village 05.jpg’ (CC0, Bgag)",
    "qrPng": "/hotspots/qr/bukchon-samcheong.png",
    "qrSvg": "/hotspots/qr/bukchon-samcheong.svg",
    "typeGroup": "한옥·문화"
  },
  {
    "no": 7,
    "slug": "jamsil-lotte-world-tower",
    "name": "잠실 롯데월드타워 일대",
    "nameEn": "Lotte World Tower & Jamsil",
    "region": "서울 송파",
    "regionEn": "Songpa, Seoul",
    "regionGroup": "서울",
    "typeLabel": "랜드마크",
    "tagline": "555m 타워와 서울스카이, 롯데월드몰·석촌호수가 있는 복합 랜드마크",
    "address": "서울특별시 송파구 올림픽로 300 (신천동)",
    "lat": 37.512554,
    "lng": 127.102679,
    "transit": "지하철 2호선 잠실역 1·2번 출구, 8호선 잠실역 10·11번 출구에서 도보권입니다.",
    "parking": "롯데월드타워·몰 주차장을 이용합니다(평일 10:00~20:00 10분당 600원, 주말·공휴일 800원, 20:00~익일 10:00 200원 안내). 서울스카이 당일 이용 시 최대 4시간 할인(4,800원)이 있으나 사전 정산이 필요합니다.",
    "hours": "서울스카이 일~목 10:30~22:00, 금~토 10:30~23:00(입장 마감은 종료 1시간 전) · 몰·매장별 상이",
    "closed": "연중무휴",
    "phone": "02-1661-2000 (롯데월드 고객센터)",
    "homepage": "https://seoulsky.lotteworld.com/",
    "summary": [
      "롯데월드타워는 555m 높이의 서울 송파구 롯데월드몰 복합단지 중심 타워입니다. 117~123층의 전망대 서울스카이에서 서울을 360도로 내려다볼 수 있고, 아래로 롯데월드 어드벤처·롯데월드몰·백화점·호텔이 이어집니다.",
      "2호선·8호선 잠실역 1·2·10·11번 출구와 연결되고, 석촌호수 산책로가 바로 옆입니다. 석촌호수 봄 벚꽃과 잠실 야경을 함께 보려는 방문객이 많습니다."
    ],
    "highlights": [
      "서울스카이 전망대(117~123층, 500m)",
      "롯데월드몰·롯데월드 어드벤처",
      "석촌호수 산책·잠실 한강공원",
      "2·8호선 잠실역 1·2·10·11번 출구"
    ],
    "nearby": "석촌호수, 롯데월드, 잠실종합운동장, 잠실한강공원이 가깝습니다.",
    "tips": "서울스카이 운영시간·요금과 주차 할인은 바뀔 수 있어 방문 전 공식 홈페이지에서 확인하세요. 하이패스 자동결제 전 사전 정산이 필요합니다.",
    "faq": [
      {
        "q": "서울스카이 운영시간은 언제인가요?",
        "a": "일~목 10:30~22:00, 금~토 10:30~23:00이며 입장은 종료 1시간 전에 마감됩니다."
      },
      {
        "q": "주차 할인은 어떻게 받나요?",
        "a": "서울스카이 당일 이용 시 입장 게이트에서 주차 할인권을 받아 사전 정산해야 최대 4시간 할인(4,800원)이 적용됩니다."
      }
    ],
    "en": {
      "summary": "Lotte World Tower is Seoul's 555-metre landmark in Jamsil, home to the Seoul Sky observatory on floors 117-123, Lotte World Mall and Adventure, with Seokchon Lake beside it and Jamsil Station exits 1-2 on Line 2."
    },
    "source": "서울관광재단 비짓서울·서울스카이 공식 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/jamsil-lotte-world-tower.jpg",
    "imageCredit": "위키미디어 공용 ‘제2롯데월드타워 01.jpg’ (CC BY-SA 4.0, Pectus Solentis)",
    "qrPng": "/hotspots/qr/jamsil-lotte-world-tower.png",
    "qrSvg": "/hotspots/qr/jamsil-lotte-world-tower.svg",
    "typeGroup": "랜드마크"
  },
  {
    "no": 8,
    "slug": "busan-haeridan-gil",
    "name": "부산 해리단길",
    "nameEn": "Haeridan-gil, Haeundae",
    "region": "부산 해운대",
    "regionEn": "Haeundae, Busan",
    "regionGroup": "부산",
    "typeLabel": "카페·산책",
    "tagline": "옛 해운대역 뒤편 기찻길 골목, 해운대의 ‘경리단길’",
    "address": "부산광역시 해운대구 우동 510-7 일대 (해리단길)",
    "lat": 35.165366,
    "lng": 129.157623,
    "transit": "부산 2호선 해운대역 4번 출구에서 도보 약 4분입니다. '해운대도시철도역' 정류장에 100·100-1·115-1·141·181·200·31·38·39·63·1001·1006·1011번 등 버스가 정차합니다.",
    "parking": "해리단길공영주차장(우동 524-16, 74면)이 09:00~22:00 운영합니다. 10분당 300원, 일 최대 8,000원입니다.",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "051-749-5700 (해운대관광안내소)",
    "homepage": "https://www.visitbusan.net/index.do?menuCd=DOM_000000202003001000&uc_seq=389",
    "summary": [
      "해리단길은 해운대 옛 기찻길 뒤편 마을 골목을 따라 카페·음식점·소품숍이 들어선 부산 해운대구의 핫플 거리입니다. 서울 경리단길에서 이름을 따왔고, 낡은 담벼락 벽화와 개성 있는 가게들이 이어집니다.",
      "부산 2호선 해운대역 4번 출구에서 도보 4분 거리이고, 해운대해수욕장·해운대전통시장·동백섬과 가까워 바다와 골목을 함께 즐기기 좋습니다."
    ],
    "highlights": [
      "옛 해운대 기찻길 뒤편 골목의 카페·음식점",
      "해운대역 4번 출구 도보 4분",
      "브런치·베이커리·로컬 숍",
      "해운대해수욕장·전통시장과 가까움"
    ],
    "nearby": "해운대해수욕장, 해운대전통시장, 동백섬이 도보권입니다.",
    "tips": "주말 낮에는 해리단길공영주차장이 금방 찹니다. 해운대역 4번 출구에서 도보로 오는 것이 편합니다.",
    "faq": [
      {
        "q": "해리단길은 어느 역에서 가까운가요?",
        "a": "부산 2호선 해운대역 4번 출구에서 도보 약 4분입니다."
      },
      {
        "q": "주차 요금은 어떻게 되나요?",
        "a": "해리단길공영주차장(74면)은 09:00~22:00 운영, 10분당 300원, 일 최대 8,000원입니다."
      }
    ],
    "en": {
      "summary": "Haeridan-gil is Haeundae's hip alley behind the old Haeundae Station, filled with cafes, eateries and local shops. Haeundae Station Exit 4 on Busan Metro Line 2 is a 4-minute walk."
    },
    "source": "부산광역시 비짓부산·해운대구 공영주차장 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/busan-haeridan-gil.jpg",
    "imageCredit": "위키미디어 공용 ‘Haeundae Station Old Building.jpg’ (CC BY-SA 4.0, Minseong Kim)",
    "qrPng": "/hotspots/qr/busan-haeridan-gil.png",
    "qrSvg": "/hotspots/qr/busan-haeridan-gil.svg",
    "typeGroup": "카페·산책"
  },
  {
    "no": 9,
    "slug": "busan-gwangalli",
    "name": "부산 광안리",
    "nameEn": "Gwangalli Beach & Cafe Street",
    "region": "부산 수영",
    "regionEn": "Suyeong, Busan",
    "regionGroup": "부산",
    "typeLabel": "카페·산책",
    "tagline": "광안대교 야경을 가장 가까이 보는 바다 카페 거리",
    "address": "부산광역시 수영구 광안해변로 219 (광안동) 일대",
    "lat": 35.150888,
    "lng": 129.116781,
    "transit": "부산 2호선 광안역 3·5번 출구 또는 금련산역 1·3번 출구에서 도보 약 3~8분입니다. 해변 쪽 버스 노선도 많습니다.",
    "parking": "광안리해수욕장 공영주차장(광안동 198-3)이 24시간 운영합니다. 10분당 500원, 1일 최대 15,000원입니다.",
    "hours": "해변 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "051-120 (부산 민원콜센터)",
    "homepage": "https://www.visitbusan.net/index.do?lang_cd=ko&menuCd=DOM_000000201003001000&uc_seq=399",
    "summary": [
      "광안리는 부산 수영구의 광안리해수욕장과 광안대교가 가장 가까이 보이는 해변 상권입니다. 해변을 따라 바다 전망 카페와 레스토랑·펍이 이어지고, 저녁에는 광안대교 조명이 야경을 만듭니다.",
      "부산 2호선 광안역 3·5번 출구, 금련산역 1·3번 출구에서 도보권이고, 민락수변공원·밀락더마켓·광안대교가 이어집니다. 주말 밤에는 거리 공연과 야경을 보려는 인파가 몰립니다."
    ],
    "highlights": [
      "광안대교 야경과 광안리해수욕장",
      "바다 전망 카페·레스토랑 거리",
      "광안역·금련산역 도보권",
      "민락수변공원·밀락더마켓 인접"
    ],
    "nearby": "민락수변공원, 밀락더마켓, 광안대교, 해운대가 가깝습니다.",
    "tips": "여름 성수기와 주말 저녁에는 해변이 매우 붐빕니다. 드론 라이트쇼 등 행사 일정은 방문 전 공식 안내를 확인하세요.",
    "faq": [
      {
        "q": "광안리는 어느 역에서 가까운가요?",
        "a": "부산 2호선 광안역 3·5번 출구 또는 금련산역 1·3번 출구에서 도보 약 3~8분입니다."
      },
      {
        "q": "주차비는 얼마인가요?",
        "a": "광안리해수욕장 공영주차장은 24시간 운영, 10분당 500원, 1일 최대 15,000원입니다."
      }
    ],
    "en": {
      "summary": "Gwangalli Beach is Busan's seaside cafe and dining strip facing the Gwangan Bridge, a short walk from Gwangalli Station (Line 2) exits 3 and 5. The bridge lights up for the night view."
    },
    "source": "부산광역시 비짓부산·수영구 공영주차장 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/busan-gwangalli.jpg",
    "imageCredit": "위키미디어 공용 ‘Gwangalli Beach and Gwangan Bridge Busan.jpg’ (CC BY-SA 4.0, Masterhatch)",
    "qrPng": "/hotspots/qr/busan-gwangalli.png",
    "qrSvg": "/hotspots/qr/busan-gwangalli.svg",
    "typeGroup": "카페·산책"
  },
  {
    "no": 10,
    "slug": "jeonju-hanok-village",
    "name": "전주 한옥마을",
    "nameEn": "Jeonju Hanok Village",
    "region": "전북 전주",
    "regionEn": "Jeonju, Jeonbuk",
    "regionGroup": "전북",
    "typeLabel": "한옥·문화",
    "tagline": "700여 채 한옥이 모인 전주 대표 관광지, 한복·먹거리·한옥 숙박",
    "address": "전북특별자치도 전주시 완산구 기린대로 99 (한옥마을 관광안내소)",
    "lat": 35.814854,
    "lng": 127.152624,
    "transit": "전주역에서 12·60·79·109·119·142·508·536·542·546·806·817·871·872번 등 버스로 약 25분(전동성당·한옥마을 하차)입니다. 고속버스터미널에서는 79·999·1994번으로 약 15분입니다.",
    "parking": "한옥마을 제1공영주차장(기린대로 99, 293면)·제2(어진길 30-10, 176면)·제3(간납로 20, 72면)은 24시간 운영, 30분 1,200원·15분당 600원·일 최대 14,400원입니다. 제4공영주차장(춘향로 5299, 636면)은 무료이며 셔틀버스가 운행합니다.",
    "hours": "마을 상시 개방(24시간) · 한옥마을 관광안내소 연중무휴 24시간 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "063-282-1330 (전주한옥마을 관광안내소)",
    "homepage": "https://hanok.jeonju.go.kr/",
    "summary": [
      "전주 한옥마을은 700여 채의 한옥이 모여 있는 전북 전주시 완산구의 대표 관광지입니다. 경기전과 전동성당, 오목대, 자만벽화마을이 어우러지고 한복 대여점·한옥 카페·전통 찻집·한옥 숙박이 가득합니다.",
      "전주역에서 버스로 약 25분, 고속버스터미널에서 약 15분 거리입니다. 남부시장·풍남문과 도보권이고 제4공영주차장은 무료로 셔틀버스가 운행해 차로 온 여행객도 편리합니다."
    ],
    "highlights": [
      "경기전·전동성당·오목대·자만벽화마을",
      "한복 대여·한옥 카페·전통 찻집",
      "남부시장·풍남문 도보권",
      "제4공영주차장 무료 + 셔틀버스"
    ],
    "nearby": "경기전, 전동성당, 오목대, 남부시장, 풍남문이 도보권입니다.",
    "tips": "주말·성수기에는 제1~3공영주차장이 일찍 만차가 되니 무료인 제4공영주차장과 셔틀버스를 이용하면 편합니다. 한복 대여 가격·시간은 업체별로 확인하세요.",
    "faq": [
      {
        "q": "전주 한옥마을 주차는 어디가 편한가요?",
        "a": "제4공영주차장(춘향로 5299, 636면)이 무료이고 셔틀버스가 운행합니다. 제1~3공영주차장은 유료입니다."
      },
      {
        "q": "전주역에서 어떻게 가나요?",
        "a": "전주역 승강장에서 12·60·79·109·119·142·508·536·542·546·806·817·871·872번 등 버스로 약 25분, 전동성당·한옥마을 하차입니다."
      }
    ],
    "en": {
      "summary": "Jeonju Hanok Village gathers more than 700 traditional hanok houses around Gyeonggijeon, Jeondong Cathedral and Omokdae, with hanbok rentals, hanok cafes and guesthouses. Free shuttle buses run from Parking Lot 4."
    },
    "source": "전주한옥마을 공식 홈페이지, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/jeonju-hanok-village.jpg",
    "imageCredit": "위키미디어 공용 ‘Jeonju Hanok Village 20230408 006.jpg’ (CC BY-SA 4.0, Mobius6)",
    "qrPng": "/hotspots/qr/jeonju-hanok-village.png",
    "qrSvg": "/hotspots/qr/jeonju-hanok-village.svg",
    "typeGroup": "한옥·문화"
  },
  {
    "no": 11,
    "slug": "gyeongju-hwangnidan-gil",
    "name": "경주 황리단길",
    "nameEn": "Hwangnidan-gil, Gyeongju",
    "region": "경북 경주",
    "regionEn": "Gyeongju, Gyeongbuk",
    "regionGroup": "경북",
    "typeLabel": "한옥·문화",
    "tagline": "첨성대 옆, 경주 한옥을 개조한 카페·음식점·소품샵 거리",
    "address": "경상북도 경주시 포석로 1080 (황남동) 일대",
    "lat": 35.835296,
    "lng": 129.210435,
    "transit": "경주역·시외·고속버스터미널에서 60·61·70·50·51·700번 등 버스로 '서라벌문화회관' 하차 후 도보 약 10분, 터미널에서는 '내남사거리' 하차 후 도보 약 3분입니다.",
    "parking": "황리단길 공영주차장(첨성로 30, 894면)이 조성되어 상반기 무료 개방 안내가 있었습니다. 노동공영주차장(태종로 767)도 이용할 수 있습니다. 요금·운영은 방문 전 확인하세요.",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "",
    "homepage": "https://www.gyeongju.go.kr/hwangridan/",
    "summary": [
      "황리단길은 경주 황남동 일대의 도로를 따라 한옥을 개조한 카페·음식점·소품샵·게스트하우스가 이어지는 경주의 대표 핫플 거리입니다. 이름은 ‘황남동’과 ‘경리단길’을 합쳐 붙여졌고, 경주 여행의 젊은 중심지가 됐습니다.",
      "첨성대·대릉원·국립경주박물관·동궁과 월지가 도보권이라 낮에는 유적을, 저녁에는 황리단길 골목을 걷는 코스가 인기입니다. 894면 규모의 황리단길 공영주차장과 경주시 순환버스도 운행됩니다."
    ],
    "highlights": [
      "첨성대·대릉원·동궁과 월지 도보권",
      "한옥 개조 카페·음식점·소품샵",
      "894면 황리단길 공영주차장",
      "경주시 순환버스(월정1~3번·10·11번) 연계"
    ],
    "nearby": "첨성대, 대릉원, 국립경주박물관, 동궁과 월지, 교촌한옥마을이 가깝습니다.",
    "tips": "주말·성수기에는 황리단길 공영주차장도 붐빕니다. 주차 후 순환버스로 보문단지·불국사까지 이동할 수 있습니다.",
    "faq": [
      {
        "q": "황리단길 주차장은 있나요?",
        "a": "황리단길 공영주차장(첨성로 30)이 894면 규모로 조성되어 있고, 노동공영주차장(태종로 767)도 이용할 수 있습니다. 요금은 방문 전 확인하세요."
      },
      {
        "q": "경주역에서 어떻게 가나요?",
        "a": "경주역에서 60·61·70·50·51·700번 버스로 서라벌문화회관 하차 후 도보 약 10분입니다."
      }
    ],
    "en": {
      "summary": "Hwangnidan-gil is Gyeongju's young hip street, where hanok houses have become cafes, restaurants and shops right beside Cheomseongdae, Daereungwon and Donggung Palace. A 894-space public parking lot serves the area."
    },
    "source": "경주시 문화관광·상상 황리단길 공식 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/gyeongju-hwangnidan-gil.jpg",
    "imageCredit": "위키미디어 공용 ‘Hwangnidan-gil 01.jpg’ (CC BY-SA 4.0, Seefooddiet)",
    "qrPng": "/hotspots/qr/gyeongju-hwangnidan-gil.png",
    "qrSvg": "/hotspots/qr/gyeongju-hwangnidan-gil.svg",
    "typeGroup": "한옥·문화"
  },
  {
    "no": 12,
    "slug": "daegu-dongseongno",
    "name": "대구 동성로",
    "nameEn": "Dongseongno, Daegu",
    "region": "대구 중구",
    "regionEn": "Jung-gu, Daegu",
    "regionGroup": "대구",
    "typeLabel": "쇼핑·번화가",
    "tagline": "대구 최대 번화가, 쇼핑·먹거리·거리 공연이 모인 중심 상권",
    "address": "대구광역시 중구 동성로 일대 (성내1동·공평동 등)",
    "lat": 35.872971,
    "lng": 128.595828,
    "transit": "대구 1호선 중앙로역·반월당역(1·2호선 환승)이 도보권입니다. 중앙로역에서 도보 약 5분, 반월당역에서 도보 약 8분입니다.",
    "parking": "동성로중앙유료주차장(동성로2길 80, 305면, 24시간), 대원유료주차장(동성로1길 15, 73면) 등 민영 주차장이 있습니다. 주말에는 혼잡합니다.",
    "hours": "거리 상시 개방 · 매장별 영업시간 상이",
    "closed": "매장별 상이",
    "phone": "",
    "homepage": "",
    "summary": [
      "동성로는 대구 중구의 중심 번화가로, 쇼핑몰·브랜드 매장·카페·먹거리 골목과 거리 공연이 모여 있는 대구 최대 상권입니다. 동성로1길부터 3길 일대 골목마다 젊은 층이 찾는 가게가 빽빽합니다.",
      "대구 1호선 중앙로역과 반월당역에서 도보권이고, 서문시장·약령시·대구 근대역사관·2·28기념중앙공원과도 가까워 대구 시내 여행의 중심이 됩니다."
    ],
    "highlights": [
      "동성로 쇼핑 거리와 골목 상권",
      "중앙로역·반월당역 도보권",
      "서문시장·약령시·근대역사관 도보권",
      "거리 공연·카페·먹거리 골목"
    ],
    "nearby": "서문시장, 대구 약령시, 대구 근대역사관, 2·28기념중앙공원이 가깝습니다.",
    "tips": "주말 저녁에는 거리 공연과 인파가 몰립니다. 동성로 골목은 차량 통행이 많으니 주차장을 미리 정하고 걷는 편이 좋습니다.",
    "faq": [
      {
        "q": "동성로는 어느 지하철역에서 가까운가요?",
        "a": "대구 1호선 중앙로역(도보 약 5분)과 반월당역(1·2호선 환승, 도보 약 8분)이 가깝습니다."
      },
      {
        "q": "주차장이 있나요?",
        "a": "동성로중앙유료주차장(305면), 대원유료주차장(73면) 등 민영 주차장이 있습니다."
      }
    ],
    "en": {
      "summary": "Dongseongno is Daegu's main downtown shopping and nightlife district, packed with stores, cafes and street performances between Jungangno and Banwoldang stations."
    },
    "source": "대구광역시 중구 안내·대구시 주차 안내, 2026-12-21 확인",
    "cover": "/hotspots/img/hotspots/daegu-dongseongno.jpg",
    "imageCredit": "위키미디어 공용 ‘Dongseongro Rodeo Street on February 20th, 2016.jpg’ (CC BY-SA 4.0, Choi2451)",
    "qrPng": "/hotspots/qr/daegu-dongseongno.png",
    "qrSvg": "/hotspots/qr/daegu-dongseongno.svg",
    "typeGroup": "쇼핑·번화가"
  }
];

export function hotspotBySlug(slug: string): PlaceGuide | undefined {
  return hotspotGuides.find((guide) => guide.slug === slug);
}

export function hotspotPath(slug: string): string {
  return `/hotspots/${slug}/`;
}

export function hotspotPathEn(slug: string): string {
  return `/en/hotspots/${slug}/`;
}
