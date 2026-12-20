import { FestivalInfoBotSlot } from "@/components/festival-bot-slot";
import {
  FESTIVAL_LANG_LINE,
  FESTIVAL_LEGAL_LINE,
  FESTIVAL_LEGAL_LINE_EN,
  FESTIVAL_REQUEST_EMAIL,
  FESTIVAL_REQUEST_LINE,
} from "@/config/festivals";

/** 모든 축제 페이지 상단 고정 1줄 — "공식 주최측이 아닌 여행 정보 안내입니다." */
export function FestivalLegalBar({ locale }: { locale: "ko" | "en" }) {
  return (
    <div className="sticky top-16 z-40 border-y border-gold/35 bg-gold-soft/95 backdrop-blur">
      <p className="shell py-2 text-center text-[12.5px] font-extrabold leading-snug tracking-[-0.01em] text-ink sm:text-[13.5px]">
        {FESTIVAL_LEGAL_LINE}
        {locale === "en" ? (
          <span className="mt-0.5 block text-[11px] font-bold text-muted">{FESTIVAL_LEGAL_LINE_EN}</span>
        ) : null}
      </p>
    </div>
  );
}

/** 하단 푸터 — 수정·삭제 요청 창구 1줄 + 안전선 + 다국어 문구 */
export function FestivalLegalFooterBand({ locale, slug }: { locale: "ko" | "en"; slug?: string }) {
  return (
    <div className="mt-10 border-t border-line pt-5 text-center text-[12.5px] leading-relaxed text-muted">
      <p className="font-bold text-ink">
        <a href={`mailto:${FESTIVAL_REQUEST_EMAIL}`} className="hover:underline">
          {FESTIVAL_REQUEST_LINE}
        </a>
      </p>
      <p className="mt-1">
        {FESTIVAL_LEGAL_LINE}
        {locale === "en" ? ` · ${FESTIVAL_LEGAL_LINE_EN}` : ""}
      </p>
      <p className="mt-1">{FESTIVAL_LANG_LINE}</p>
      {slug ? <FestivalInfoBotSlot slug={slug} /> : null}
    </div>
  );
}
