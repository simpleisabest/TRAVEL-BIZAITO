/**
 * 고밀집 핫플 1차(/markets/ · /hotspots/ · /venues/) 공통 설정.
 *
 * 2027-01-01 스위치 대기:
 *  - 지금은 세 페이지에 안내 도우미 자리·버튼·외부 스크립트를 넣지 않는다(0건).
 *  - 아래 SHOW_HOTSPOT_INFO_BOT 값만 true로 바꾸면 준비된 영역이 그대로 켜진다.
 */
export const SHOW_HOTSPOT_INFO_BOT = false as boolean;

/** 모든 페이지 상단 고정 1줄(법적 안전선) */
export const HOTSPOT_LEGAL_LINE = "공식 운영기관이 아닌 방문 정보 안내입니다.";
export const HOTSPOT_LEGAL_LINE_EN = "This is a visitor information guide, not the official operator.";

/** 변동 가능 정보 옆·하단에 붙이는 확인 안내 */
export const HOTSPOT_CHECK_LINE = "방문 전 공식 안내를 꼭 확인해 주세요.";
export const HOTSPOT_CHECK_LINE_EN = "Please check the official notice before you visit.";

/** 하단 푸터의 수정·삭제 요청 창구 1줄 */
export const HOTSPOT_REQUEST_LINE = "정보 수정·삭제 요청: support@bizaito.com";
export const HOTSPOT_REQUEST_EMAIL = "support@bizaito.com";

/** 다국어 표기는 숫자 없이 이 문구만 쓴다 */
export const HOTSPOT_LANG_LINE = "전 세계 언어 지원 · 엔진 탑재";

export const HOTSPOT_BASE_URL = "https://travel.bizaito.com";

export const HOTSPOT_UPDATED_ISO = "2026-12-21T11:00:00+09:00";
