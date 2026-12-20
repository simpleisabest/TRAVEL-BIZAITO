import { SHOW_FESTIVAL_INFO_BOT } from "@/config/festivals";

/**
 * 2027-01-01 공개 스위치가 켜질 때까지는 아무것도 렌더링하지 않는다.
 * 지금은 자리·버튼·스크립트 모두 0건이다. 스위치를 true로 바꾸면 이 영역이 나타난다.
 */
export function FestivalInfoBotSlot({ slug }: { slug: string }) {
  if (!SHOW_FESTIVAL_INFO_BOT) return null;
  return <div data-festival-info-slot={slug} aria-hidden="true" />;
}
