/**
 * 비자이토 패밀리 — bizaito.com 의 노출 목록과 같게 유지한다(비공개 서비스는 뺀다).
 * 로고는 각 사이트의 실제 공식 투명 PNG 만 쓴다. 새로 그리지 않는다.
 *   - BIZAITO/public/family-icons/*.png
 *   - SHOPPING-BIZAITO/public/icons/shopping-mark.png
 *   - 이 사이트: 대표님이 주신 지구본+나침반 컷아웃(public/logo/trip-mark-256.png)
 */
export type FamilySite = {
  id: string;
  name: string;
  nameEn: string;
  url: string;
  tag: string;
  icon: string;
  /** 이 사이트 자신 */
  self?: boolean;
};

export const familySites: readonly FamilySite[] = [
  { id: "bizaito", name: "비자이토", nameEn: "BIZAITO", url: "https://bizaito.com", tag: "AI 채널 · 스토어", icon: "bizaito" },
  { id: "travel", name: "비자이토 트립", nameEn: "BIZAITO TRIP", url: "https://travel.bizaito.com", tag: "여행 포털", icon: "travel", self: true },
  { id: "shopping", name: "쇼핑 비자이토", nameEn: "SHOPPING BIZAITO", url: "https://shopping.bizaito.com", tag: "쇼핑 큐레이션", icon: "shopping" },
  { id: "cloudtem", name: "클라우드템", nameEn: "CLOUDTEM", url: "https://cloudtem.co.kr", tag: "AI 쇼핑몰", icon: "cloudtem" },
  { id: "prime-coding-lab", name: "프라임코딩랩", nameEn: "PRIME CODING LAB", url: "https://primecodinglab.com", tag: "AI 바이브 코딩 교육", icon: "prime-coding-lab" },
  { id: "dbtalk", name: "디비톡", nameEn: "DB TALK", url: "https://www.dbtalk.biz", tag: "AI 모객 관리", icon: "dbtalk" },
  { id: "backlink-signal", name: "백링크 시그널", nameEn: "BACKLINK SIGNAL", url: "https://backlinksignal.com", tag: "SEO · 백링크", icon: "backlink-signal" },
  { id: "winner-trading-x", name: "위너 트레이딩 X", nameEn: "WINNER TRADING X", url: "https://winnertradingx.com", tag: "페이퍼 트레이딩", icon: "winner-trading-x" },
  { id: "neos-tools", name: "네오스 툴즈", nameEn: "NEOS TOOLS", url: "https://neostools.com", tag: "무료 온라인 도구", icon: "neos-tools" },
  { id: "fix-world", name: "픽스 월드", nameEn: "FIX WORLD", url: "https://fixworld.app", tag: "프린터 문제 해결", icon: "fix-world" },
  { id: "index-world", name: "인덱스 월드", nameEn: "INDEX WORLD", url: "https://indexworld.app", tag: "경제 지표", icon: "index-world" },
  { id: "ohmyrental", name: "오마이렌탈", nameEn: "OH MY RENTAL", url: "https://rental.bizaito.com", tag: "렌탈 비교", icon: "ohmyrental" },
  { id: "play", name: "비자이토 플레이", nameEn: "BIZAITO PLAY", url: "https://play.bizaito.com", tag: "눈썰미 게임", icon: "play" },
] as const;
