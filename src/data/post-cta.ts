/**
 * travel.bizaito.com — 글마다 다른 2단 CTA (2026-12-15 2단계).
 *
 *  ① mid  — 본문 45% 지점. 그 글의 금액·조건을 그대로 인용한 질문형 후크 + 계산·비교 버튼
 *  ② end  — 글 끝. 그 글의 결론에서 다음 행동(내 조건 계산 · 제휴 확인)으로
 *
 * 돌려쓰기 금지: 글마다 인용하는 숫자와 묻는 질문이 다르다. 여기 없는 새 글은 기본 카드가 붙는다.
 * 링크는 `plan`(내 조건 경비 계산) · `deals`(제휴) · `guides`(국가 가이드) · `country:<코드>` · `post:<slug>`.
 */

export type TravelCtaTarget = string;

export type TravelCtaBlock = {
  kicker: string;
  hook: string;
  body: string;
  action: string;
  target: TravelCtaTarget;
  alt?: { label: string; target: TravelCtaTarget };
};

export type TravelCtaSpec = {
  mid: TravelCtaBlock;
  end: TravelCtaBlock;
  /** 내 조건 1줄 요약 — 복사·공유에 쓰는 순수 텍스트 */
  summary: string;
};

const SPECS: Record<string, TravelCtaSpec> = {
  "winter-trip-december": {
    mid: {
      kicker: "12월 목적지 정하는 중",
      hook: "호이안 90만원, 홋카이도 110만원 — 우리 가족 예산은 어느 쪽인가요",
      body: "본문은 3박4일 1인 기준으로 항공·숙소·식비·교통·액티비티를 같은 잣대로 더했습니다. 따뜻한 남쪽 4곳과 눈 있는 3곳은 비행시간과 옷값에서 갈립니다.",
      action: "내 조건으로 경비 계산",
      target: "plan",
    },
    end: {
      kicker: "가고 싶은 곳이 정해졌다면",
      hook: "비행시간 5시간과 14시간은 준비물도 예산도 다릅니다",
      body: "타이베이 2시간 30분·약 80만원, 호이안 5시간·약 90만원, 방콕 6시간·약 100만원. 나라 가이드에서 날짜와 인원을 바꿔 다시 계산할 수 있습니다.",
      action: "베트남 가이드에서 다시 계산",
      target: "country:vn",
      alt: { label: "7곳 항공·숙소 제휴 보기", target: "deals" },
    },
    summary:
      "12월 3박4일 1인 기준: 타이베이 80만, 호이안 90만, 방콕과 도쿄 100만, 홋카이도 110만, 시드니와 파리 200만원",
  },
  "japan-3nights-budget": {
    mid: {
      kicker: "일본 3박4일 110만원",
      hook: "110만원 중 항공이 34만원입니다. 날짜를 하루 옮기면 얼마가 빠질까요",
      body: "본문 합계 — 항공 34만 · 숙소 31만 5천 · 식비 20만 8천 · 교통 6만 8천 · 액티비티 8만 4천. 알뜰 스타일이면 78만원, 여유 스타일이면 168만원입니다.",
      action: "내 날짜로 일본 경비 계산",
      target: "country:jp",
    },
    end: {
      kicker: "110만원을 78만원으로",
      hook: "무엇부터 줄여야 할까요",
      body: "본문 절감 순서대로 날짜 → 숙소 위치 → 액티비티 수입니다. 신칸센을 넣으면 교통비가 3만~5만원 늘어납니다.",
      action: "일본 가이드에서 다시 계산",
      target: "country:jp",
      alt: { label: "항공·숙소 제휴 조건 보기", target: "deals" },
    },
    summary:
      "일본 3박4일 110만원: 항공 34만, 숙소 31만5천, 식비 20만8천, 교통 6만8천, 액티비티 8만4천. 알뜰 78만, 여유 168만",
  },
  "booking-order": {
    mid: {
      kicker: "예약 순서",
      hook: "항공·숙소·투어 중 무엇을 먼저 예약해야 손해가 없을까요",
      body: "본문 원칙은 되돌리기 어려운 것부터 — 1단계 항공(날짜 확정), 2단계 숙소(무료 취소 마감일을 달력에), 3단계 날짜 지정 투어, 4단계 eSIM·보험(출발 2주 전).",
      action: "1단계 항공 조건부터 보기",
      target: "deals",
    },
    end: {
      kicker: "무료 취소는 시간을 사는 장치",
      hook: "숙소 무료 취소 마감일을 달력에 넣으셨나요",
      body: "마감일을 넘기면 순서를 잘 짜도 수수료가 나갑니다. 본문 4단계 메모를 그대로 복사해 쓰세요.",
      action: "숙소 무료 취소 조건 보기",
      target: "deals",
      alt: { label: "준비물·통신 점검하기", target: "post:pre-trip-prep" },
    },
    summary:
      "예약 순서: 항공(날짜 확정) → 숙소(무료 취소 마감일 기록) → 날짜 지정 투어 → eSIM과 보험(출발 2주 전)",
  },
  "winter-camping-checklist": {
    mid: {
      kicker: "동계 캠핑 장비",
      hook: "12월 캠핑, 텐트보다 매트 R값이 먼저입니다. R4면 충분할까요",
      body: "본문 기준 — 매트 R값 4 이상, 침낭 쾌적 온도 -10도 이하, 4계절 텐트 또는 동계 이너텐트. 바닥에서 올라오는 냉기를 먼저 막습니다.",
      action: "국내 캠핑·숙소 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "사고를 막는 세 가지",
      hook: "일산화탄소·결로·저체온증은 다 밤에 옵니다",
      body: "난로는 설명서의 환기 조건을 지키고 요리는 텐트 밖에서. 첫 겨울 캠핑이면 예약 전에 전원·화장실 거리부터 확인하세요.",
      action: "국내 숙소·캠핑 조건 보기",
      target: "deals",
      alt: { label: "철수 시간부터 정하는 법", target: "post:winter-camping-exit" },
    },
    summary:
      "동계 캠핑 최소 기준: 매트 R값 4 이상, 침낭 -10도 이하, 4계절 텐트, 요리는 텐트 밖, 환기구 상시 열기",
  },
  "festival-calendar": {
    mid: {
      kicker: "축제 달력",
      hook: "1월부터 12월까지, 어느 달에 날짜를 비워 두시겠어요",
      body: "축제 날짜는 해마다 바뀝니다. 본문 방식은 '몇 월에 어디로'만 정하고 항공·숙소는 주최 측 발표 뒤에 잡는 것. 숙소는 축제장 도보 20~30분이 기준입니다.",
      action: "월별 항공·숙소 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "축제 여행에서 꼭 확인할 것",
      hook: "막차 시간까지 확인하셨나요",
      body: "귀가 동선은 대중교통 막차 시간을 먼저 보고, 숙소는 축제장에서 도보 20~30분 안쪽으로 잡으세요.",
      action: "축제 도시 숙소 보기",
      target: "deals",
      alt: { label: "연말 축제 붐비는 시간", target: "post:year-end-festival-timing" },
    },
    summary:
      "축제 여행 순서: 월 정하기 → 도시 정하기 → 주최 측 발표 확인 → 예약. 숙소는 축제장 도보 20~30분",
  },
  "pre-trip-prep": {
    mid: {
      kicker: "출발 4주 전",
      hook: "여권 유효기간 6개월, 남아 있나요",
      body: "본문 순서 — 4주 전 서류와 입국 조건, 2주 전 결제 수단(카드 2장), 1주 전 통신과 전원, 전날 오프라인 저장. 유효기간이 6개월 미만이면 입국이 막힐 수 있습니다.",
      action: "국가별 입국 조건 보기",
      target: "guides",
    },
    end: {
      kicker: "복사해서 쓰는 준비물 목록",
      hook: "출발 전날 한 번, 공항에서 한 번 확인하세요",
      body: "여권과 예약 확인서 PDF, 카드 2장, eSIM, 변환 플러그, 상비약. 본문 목록은 마크다운 기호 없이 그대로 복사됩니다.",
      action: "eSIM·숙소 제휴 보기",
      target: "deals",
      alt: { label: "국가별 가이드", target: "guides" },
    },
    summary:
      "출발 준비: 4주 전 여권 6개월 확인과 입국 조건, 2주 전 카드 2장, 1주 전 eSIM, 전날 오프라인 저장",
  },
  "december-trip-three-decisions": {
    mid: {
      kicker: "환전보다 먼저 정할 것",
      hook: "결제·통신·보험, 셋 중 무엇을 먼저 정하셨나요",
      body: "본문 순서는 돈 → 연결 → 보험입니다. 국제 결제 카드 2장(서로 다른 브랜드), 현금은 도착일 하루치만, ATM은 현지 통화 결제를 고릅니다.",
      action: "내 조건으로 경비 계산",
      target: "plan",
    },
    end: {
      kicker: "보험은 가입보다 확인",
      hook: "카드사 보험이 이미 겹쳐 있을 수 있습니다",
      body: "가입 전에 카드 보장 범위를 보고, 해외 의료비 보장이 없으면 그때 추가하세요.",
      action: "국가별 준비 가이드",
      target: "guides",
      alt: { label: "eSIM·숙소 제휴 보기", target: "deals" },
    },
    summary:
      "12월 여행 3결정: 카드 2장(다른 브랜드)과 하루치 현금, eSIM 또는 로밍, 보험은 카드 보장 확인 후 결정",
  },
  "winter-4day-budget-split": {
    mid: {
      kicker: "3박4일 예산 배분",
      hook: "총예산부터 정하면 왜 실패할까요",
      body: "본문 배분은 항공 35~45%, 숙소 20~30%, 식비 15~25%, 교통·입장료 10~20%, 여유분은 마지막에 10%입니다. 항공이 절반을 먹으면 숙소에서 줄여야 합니다.",
      action: "내 예산으로 항공·숙소 계산",
      target: "plan",
    },
    end: {
      kicker: "여유분 10%",
      hook: "예산을 딱 맞춰 쓰면 마지막 날이 무너집니다",
      body: "네 칸을 먼저 채우고 10%를 남기세요. 역에서 먼 숙소는 결국 교통비로 돌아옵니다.",
      action: "숙소 조건 비교",
      target: "deals",
      alt: { label: "일본 3박4일 실제 계산", target: "post:japan-3nights-budget" },
    },
    summary:
      "3박4일 예산: 항공 35~45%, 숙소 20~30%, 식비 15~25%, 교통과 입장료 10~20%, 여유분 10%",
  },
  "first-solo-trip-first-day": {
    mid: {
      kicker: "첫날 동선",
      hook: "공항에서 숙소까지, 마지막 차 시간을 확인하셨나요",
      body: "첫날 목표는 관광이 아니라 이동입니다. 숙소 주소를 현지 언어로 캡처하고, 공항에서 숙소까지 예상 시간과 막차, 늦은 체크인 가능 여부를 미리 확인하세요.",
      action: "숙소 무료 취소 조건 보기",
      target: "deals",
    },
    end: {
      kicker: "첫날 저녁",
      hook: "가까운 곳으로 정하면 여행 전체가 편해집니다",
      body: "숙소 반경 도보 10분 안에서 저녁을 끝내고, 다음 날 동선은 아침에 정하세요.",
      action: "도착 후 90분 동선 보기",
      target: "post:arrival-first-90-minutes",
      alt: { label: "eSIM 미리 준비", target: "deals" },
    },
    summary:
      "혼자 첫날: 숙소 주소 현지어 캡처, 공항에서 숙소까지 시간과 막차 확인, 늦은 체크인 확인, 저녁은 도보 10분",
  },
  "year-end-festival-timing": {
    mid: {
      kicker: "붐비는 시간",
      hook: "오후 5~7시를 피하면 하루가 달라집니다. 몇 시에 가세요",
      body: "본문 기준 — 오전 11시 이전은 사람 적고 사진 좋음, 오후 4시는 낮 사진과 점등, 오후 5~7시 가장 붐빔, 밤 9시 이후 한산하지만 막차 확인이 필요합니다.",
      action: "축제 도시 숙소 보기",
      target: "deals",
    },
    end: {
      kicker: "이동은 한 방향으로",
      hook: "같은 길을 되돌아오면 시간이 두 배 듭니다",
      body: "동선을 한 방향으로 그리고, 밤 9시 이후 이동이면 막차 시간을 먼저 확인하세요.",
      action: "월별 축제 달력 보기",
      target: "post:festival-calendar",
      alt: { label: "축제 도시 항공 보기", target: "deals" },
    },
    summary:
      "연말 축제 시간: 오전 11시 이전 한산, 오후 4시 점등, 오후 5~7시 최대 혼잡, 밤 9시 이후 한산하지만 막차 확인",
  },
  "winter-camping-exit": {
    mid: {
      kicker: "철수 시간",
      hook: "겨울 캠핑이 힘든 건 밤이 아니라 아침입니다. 몇 시에 나오세요",
      body: "본문 결론은 해가 뜨기 전 철수 시작. 결로는 환기구를 살짝 열어 줄이고, 젖은 옷은 텐트 안에 두지 않습니다.",
      action: "국내 캠핑·숙소 보기",
      target: "deals",
    },
    end: {
      kicker: "되돌아올 수 있는 계획",
      hook: "안전은 장비가 아니라 계획에서 갈립니다",
      body: "요리는 텐트 밖에서, 침낭은 아침에 바로 말리기. 귀가 시간까지 정해 두면 무리한 일정이 사라집니다.",
      action: "동계 캠핑 장비 기준 보기",
      target: "post:winter-camping-checklist",
      alt: { label: "렌터카 조건 보기", target: "deals" },
    },
    summary:
      "겨울 캠핑 철수: 해 뜨기 전 시작, 환기구 살짝 열기, 요리는 텐트 밖, 젖은 옷은 텐트 안 금지",
  },
  "arrival-first-90-minutes": {
    mid: {
      kicker: "도착 후 90분",
      hook: "입국 후 첫 90분, 어디서 시간을 잃으셨나요",
      body: "본문 순서는 통신 → 환전 → 이동입니다. eSIM은 출발 전에 설치하고, 환전은 공항에서 전부 하지 않습니다(도착일 하루치만).",
      action: "eSIM·환전 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "이동수단 두 가지 비교",
      hook: "택시와 공항철도, 미리 계산해 두셨나요",
      body: "두 가지를 비교해 두면 줄이 길 때 바로 바꿀 수 있습니다. 지도와 번역 앱은 오프라인 저장을 먼저 하세요.",
      action: "내 조건으로 경비 계산",
      target: "plan",
      alt: { label: "해외 결제 준비 점검", target: "post:december-trip-three-decisions" },
    },
    summary:
      "공항 도착 90분: eSIM 미리 설치 → 환전은 하루치만 → 이동수단 2개 비교, 지도와 번역 앱 오프라인 저장",
  },
  "january-second-week-trip": {
    mid: {
      kicker: "1월 2일 출발",
      hook: "연휴 첫날과 마지막 날을 피하면 얼마가 달라질까요",
      body: "본문 기준 — 1월 1일이 최고점, 1월 2~4일은 수요가 빠지는 구간, 중순부터 설 준비로 다시 오르고, 1월 말이 가장 비쌉니다.",
      action: "1월 2~4일 항공 보기",
      target: "deals",
    },
    end: {
      kicker: "항공권은 귀국일로 비교",
      hook: "출발일만 보면 더 비싼 표를 고릅니다",
      body: "숙소는 체크인 요일까지 함께 보세요. 1월 초는 주중 체크인이 주말보다 쌉니다.",
      action: "내 날짜로 경비 계산",
      target: "plan",
      alt: { label: "숙소 체크인 요일 비교", target: "deals" },
    },
    summary:
      "1월 초 항공: 1월 1일 최고가, 2~4일이 가장 싼 구간, 중순부터 설 준비로 상승, 1월 말 최고가",
  },
  "winter-carryon-weight": {
    mid: {
      kicker: "겨울 캐리어 무게",
      hook: "겉옷을 입고 타면 위탁 한도가 남습니다. 몇 겹까지 입으세요",
      body: "본문 기준은 레이어 세 겹, 신발은 두 켤레까지, 압축팩은 부피만 줄고 무게는 그대로입니다. 세면도구는 현지에서 사는 편이 가볍습니다.",
      action: "항공 수하물 조건 보기",
      target: "deals",
    },
    end: {
      kicker: "출발 전 저울 한 번",
      hook: "한 번 올려 보면 공항에서 버리지 않습니다",
      body: "액체류는 기내용 소량만, 상비약과 보습제는 필수로 챙기세요.",
      action: "숙소 어메니티 조건 보기",
      target: "deals",
      alt: { label: "준비물 목록 복사하기", target: "post:pre-trip-prep" },
    },
    summary:
      "겨울 캐리어: 레이어 3겹 입고 타기, 신발 2켤레, 압축팩은 부피만 줄임, 세면도구는 현지 구매, 출발 전 저울",
  },
  "sick-abroad-first-steps": {
    mid: {
      kicker: "해외에서 아플 때",
      hook: "병원부터 갔더니 보험 청구가 어려워졌다면, 순서가 문제입니다",
      body: "본문 결론은 보험사 먼저 — 24시간 긴급 연락처로 연락하고 지정 병원을 확인한 뒤 진료·영수증·진단서를 확보합니다.",
      action: "여행자 보험 조건 보기",
      target: "deals",
    },
    end: {
      kicker: "카드사 보험 중복",
      hook: "이미 카드에 보험이 붙어 있을 수 있습니다",
      body: "귀국 후 청구는 시간이 걸립니다. 서류는 그날 다 받아 두세요.",
      action: "국가별 준비 가이드",
      target: "guides",
      alt: { label: "제휴 보험·eSIM 보기", target: "deals" },
    },
    summary:
      "해외에서 아플 때 순서: 보험사 24시간 연락 → 지정 병원 확인 → 진료·영수증·진단서 확보 → 귀국 후 청구",
  },
  "yearend-toast-guide-abroad": {
    mid: {
      kicker: "송년회 자리가 이어지는 주",
      hook: "국내에서는 3초면 되는 건배사가, 해외 자리에서는 순서가 먼저입니다",
      body: "본문은 잔을 낮게 대는 순서와 원샷 여부를 나라별로 나눴습니다. 干杯와 乾杯가 다른 뜻이라는 점만 알아도 실수가 줄어듭니다.",
      action: "국가별 여행 준비 가이드",
      target: "guides",
    },
    end: {
      kicker: "연말에 떠난다면",
      hook: "현지 첫날 저녁 자리가 잡혀 있다면, 술보다 물을 먼저 챙기세요",
      body: "이른 비행기나 투어가 다음 날 있다면 첫 잔만 받고 물로 바꾸는 편이 낫습니다. 자리에서 미리 말해 두면 다음 잔을 권하지 않습니다.",
      action: "제휴 eSIM·숙소 보기",
      target: "deals",
      alt: { label: "내 조건 경비 계산", target: "plan" },
    },
    summary:
      "연말·해외 술자리 건배 순서: 3초 문장 → 잔은 상대보다 낮게 → 원샷 여부 확인 → 술 못 마시면 한 줄로 → 다음 날 일정 먼저",
  },
  "korea-dulle-trail-4500km-complete-guide": {
    mid: {
      kicker: "284코스 · 4,530km",
      hook: "네 길 중 어디부터 걸을까요 — 해파랑 750km, 서해랑 1,800km",
      body: "본문 비교표 기준 — 해파랑길 50코스, 남파랑길 90코스, 서해랑길 109코스, DMZ 평화의 길 35코스. 하루 한 코스씩 걸으면 284일입니다.",
      action: "국내 숙소·기차 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "첫 코스 정하기",
      hook: "쉬움·14km 이하·대중교통 코스부터 시작해 보세요",
      body: "서해랑길 93코스(12km·4시간)와 해파랑길 2코스(14km·5시간)가 첫 코스로 무난합니다.",
      action: "초보 첫 코스 추천 보기",
      target: "post:korea-dulle-trail-first-course-beginner",
      alt: { label: "내 조건 경비 계산", target: "plan" },
    },
    summary:
      "코리아둘레길 284코스 4,530km: 해파랑 750km·남파랑 1,470km·서해랑 1,800km·DMZ 510km. 하루 한 코스 284일",
  },
  "dmz-peace-trail-35-courses-reservation-guide": {
    mid: {
      kicker: "참가비 1인당 1만원",
      hook: "예약은 투어일 전월 1일부터 8일 전까지만 받습니다",
      body: "본문 기준 — 개인 선착순, 신청자 포함 20명(강화 30명·김포·고양·화천 40명), 만 8세 이상. 당일 미입금이면 자동 취소입니다.",
      action: "기차·국내 숙소 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "출입 준비물 세 가지",
      hook: "신분증 원본, 방문용 QR 문자, 집결지 안내 — 챙기셨나요",
      body: "미성년자는 가족관계증명서 등으로 신분증을 대신할 수 있습니다. 파주·철원·연천 코스는 동반자 본인인증까지 마쳐야 합니다.",
      action: "국내 여행 가이드 보기",
      target: "guides",
      alt: { label: "코리아둘레길 전체 가이드", target: "post:korea-dulle-trail-4500km-complete-guide" },
    },
    summary: "DMZ 평화의 길 예약: 투어일 전월 1일~8일 전, 1인당 1만원, 만 8세 이상, 신분증·방문 QR 지참",
  },
  "korea-dulle-trail-first-course-beginner": {
    mid: {
      kicker: "서해랑길 93코스 12km·4시간",
      hook: "오이도역에서 버스 한 번이면 시작점입니다",
      body: "본문 첫 코스 기준 — 93코스 12km·4시간·쉬움, 해파랑길 2코스 14km·5시간·쉬움, 서해랑길 48코스 10km·3시간 30분·쉬움.",
      action: "국내 숙소 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "첫날 세 가지만",
      hook: "따라가기 켜기, 버스 시간 메모, 스탬프함 위치",
      body: "두루누비 앱 따라가기는 필수 경유지 7곳 중 3곳 이상을 통과하면 완보로 처리됩니다.",
      action: "국내 여행 가이드 보기",
      target: "guides",
      alt: { label: "코리아둘레길 전체 가이드", target: "post:korea-dulle-trail-4500km-complete-guide" },
    },
    summary:
      "코리아둘레길 첫 코스: 서해랑 93코스 12km·4시간(오이도역 99-3번), 해파랑 2코스 14km·5시간(해운대역), 서해랑 48코스 10km·3시간 30분",
  },
  "korea-dulle-trail-bicycle-vs-walking-only": {
    mid: {
      kicker: "걷기여행길 vs 자전거길",
      hook: "코리아둘레길은 자전거로 완주할 수 있을까요",
      body: "본문 결론 — 완보인증서는 걸어서 완보한 분께 발급됩니다. 자전거 종주는 국토종주 자전거길과 자전거 자유여행 대표코스 60선을 보세요.",
      action: "국내 숙소·기차 제휴 보기",
      target: "deals",
    },
    end: {
      kicker: "도보 전용 구간",
      hook: "이기대 계단, 하조대 군사지역, 제진검문소 이후는 내려서 걸어야 합니다",
      body: "해안 도로와 나란한 해파랑길 일부 구간과 평탄한 서해랑길 구간은 라이딩으로 좋습니다.",
      action: "국내 여행 가이드 보기",
      target: "guides",
      alt: { label: "코리아둘레길 전체 가이드", target: "post:korea-dulle-trail-4500km-complete-guide" },
    },
    summary:
      "코리아둘레길 자전거: 공식은 걷기여행길, 완보인증서는 걸어서만. 라이딩은 동해안 자전거길·자전거 자유여행 60선, 도보 전용은 이기대·산악·DMZ",
  },
  "korea-dulle-trail-winter-walking-five-rules": {
    "mid": {
      "kicker": "겨울 해안 걷기",
      "hook": "12월 말 서울 일몰은 오후 5시 20분 — 코스를 끝내야 하는 시간은 3시 20분입니다",
      "body": "본문 기준 — 겨울은 12~14km·4~5시간·난이도 쉬움 코스, 오전 9~10시 출발이 기본입니다. 해파랑길 2코스(14km·5시간)처럼 짧은 코스부터 고릅니다.",
      "action": "국내 숙소·기차 제휴 보기",
      "target": "deals"
    },
    "end": {
      "kicker": "겨울 첫 코스 정하기",
      "hook": "한파·강풍특보가 있으면 다음 날로 미루고, 일몰 2시간 전까지 끝내세요",
      "body": "두루누비 코스 공지의 통제·우회 안내와 기상청 특보를 전날 확인하고, 두루누비 앱 따라가기와 보조배터리를 챙깁니다.",
      "action": "코리아둘레길 전체 가이드",
      "target": "post:korea-dulle-trail-4500km-complete-guide",
      "alt": {
        "label": "초보 첫 코스 추천",
        "target": "post:korea-dulle-trail-first-course-beginner"
      }
    },
    "summary": "코리아둘레길 겨울 걷기: 12~14km·4~5시간·난이도 쉬움 코스, 오전 9~10시 출발, 일몰 2시간 전 종료, 한파·강풍·풍랑 특보 시 연기"
  },
};

/** 새 글도 CTA 없이 나가지 않게 — 글 제목과 요약으로 기본 카드를 만든다. */
export function travelCtaFor(slug: string, title: string, deck: string): TravelCtaSpec {
  const spec = SPECS[slug];
  if (spec) return spec;
  const base: TravelCtaBlock = {
    kicker: "이 글의 결론",
    hook: title,
    body: deck,
    action: "내 조건으로 경비 계산",
    target: "plan",
  };
  return {
    mid: base,
    end: { ...base, action: "내 조건으로 경비 계산" },
    summary: title,
  };
}

export function travelCtaHref(target: TravelCtaTarget): string {
  if (target === "plan") return "/ko/#plan";
  if (target === "deals") return "/ko/deals/";
  if (target === "guides") return "/ko/guides/";
  if (target.startsWith("country:")) return `/ko/${target.slice(8)}/`;
  if (target.startsWith("post:")) return `/blog/${target.slice(5)}/`;
  return "/ko/#plan";
}

/** data-cta 키 — 글·위치·링크 종류가 남는다. */
export function travelCtaKey(position: "mid" | "end", slug: string, target: TravelCtaTarget): string {
  const kind = target === "plan" ? "plan" : target === "deals" ? "deals" : target === "guides" ? "guides" : target.split(":")[0];
  return `travel:${position}:${slug}:${kind}`;
}

/**
 * 본문 45% 지점 — 글자 수 기준으로 그 지점이 속한 섹션이 끝난 뒤에 놓는다.
 * 섹션 한가운데를 갈라 놓으면 읽던 흐름이 끊긴다.
 */
export function travelMidSectionIndex(sections: { paragraphs: string[]; list?: string[] }[]): number {
  const weight = (s: { paragraphs: string[]; list?: string[] }) =>
    s.paragraphs.join("").length + (s.list ? s.list.join("").length : 0);
  const total = sections.reduce((sum, s) => sum + weight(s), 0);
  const half = total * 0.45;
  let sum = 0;
  for (let i = 0; i < sections.length; i += 1) {
    sum += weight(sections[i]);
    if (sum >= half) return i;
  }
  return Math.max(0, sections.length - 2);
}
