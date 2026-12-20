/**
 * 고밀집 핫플 1·2차(/markets/ · /hotspots/ · /venues/ · /hubs/ · /parks/ · /campus/) 공통 가이드 타입.
 *
 * - 모든 항목은 운영기관·지자체·공공 안내로 확인한 공개 정보만 담는다.
 * - 운영시간·휴무·요금처럼 변동되는 정보는 "점포/일정에 따라 다름"으로 표기하고,
 *   방문 전 공식 안내를 확인하도록 안내한다.
 */
export type PlaceCategory = "markets" | "hotspots" | "venues" | "hubs" | "parks" | "campus";

export type PlaceFaq = { q: string; a: string };

export type PlaceGuide = {
  no: number;
  slug: string;
  name: string;
  nameEn: string;
  region: string;
  regionEn: string;
  /** 허브 필터용 광역 지역 (예: 서울, 부산) */
  regionGroup: string;
  /** 카드 배지·상세 표기용 유형 (예: 전통시장·야시장) */
  typeLabel: string;
  /** 허브 유형 필터용 묶음 (비어 있으면 유형 필터를 쓰지 않는다) */
  typeGroup: string;
  tagline: string;
  address: string;
  lat: number;
  lng: number;
  transit: string;
  parking: string;
  hours: string;
  closed: string;
  phone: string;
  homepage: string;
  cover: string;
  imageCredit: string;
  qrPng: string;
  qrSvg: string;
  summary: string[];
  highlights: string[];
  nearby: string;
  tips: string;
  faq: PlaceFaq[];
  en: { summary: string };
  source: string;
  note?: string;
};
