/**
 * 비자이토 트립 사이트 설정.
 * 사업자 정보는 대표님이 확정한 표기를 그대로 쓴다(2026-12-08).
 */
export const site = {
  name: "비자이토 트립",
  nameEn: "BIZAITO TRIP",
  domain: "travel.bizaito.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://travel.bizaito.com",
  tagline: {
    ko: "어디로 갈지부터, 얼마 쓸지까지 한 화면에서.",
    en: "Where to go, what it costs — settled on one screen.",
  },
  description: {
    ko: "11개국 여행 가이드와 예산 계산, 날짜별 일정, 할인 정보, 축제·캠핑 정보를 한 곳에 모은 여행 큐레이션 포털입니다. 항공·숙소·액티비티 링크에는 제휴 고지를 표시합니다.",
    en: "A travel portal that puts guides for 11 countries, a budget calculator, day-by-day plans, deals, and festival/camping notes on one screen. Affiliate notices are shown wherever partner links appear.",
  },
  themeColor: "#1d5ee6",
  backgroundColor: "#f6f8fc",
  since: "2026",
  contactEmail: "support@travel.bizaito.com",
  /** 2026-12-20 대표님 지시(`[#132980]`·`[#132995]`) — 푸터 최하단 `[편지] support@travel.bizaito.com` 한 줄 */
  supportEmail: "support@travel.bizaito.com",
  business: {
    company: "비자이토",
    owner: "유광호",
    businessNumber: "496-11-03655",
    mailOrderNumber: "제2026-서울강서-3410호",
    address: "서울 강서구 금낭화로23길 25, 604동 403호",
    email: "support@travel.bizaito.com",
    /** 전자상거래법상 표시하는 사업자 연락처. 스팸 방지를 위해 tel: 링크 없이 일반 텍스트로만 표시한다. */
    phone: "0507-0179-3889",
  },
  /** 제휴 고지 — 여행 링크가 있는 화면마다 이 문장을 그대로 노출한다. */
  affiliateNote: {
    ko: "이 사이트의 항공·숙소·액티비티 링크는 제휴 프로그램을 통해 연결되며, 이 링크를 통해 예약이 이뤄지면 비자이토가 제휴처로부터 일정액의 수수료를 받습니다. 가격과 조건은 제휴처에서 최종 확인하세요.",
    en: "Flight, stay and activity links on this site go through affiliate programs. When a booking is made through them, BIZAITO receives a commission from the partner. Prices and terms are confirmed at the partner.",
  },
} as const;
