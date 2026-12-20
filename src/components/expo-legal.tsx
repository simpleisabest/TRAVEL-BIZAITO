import { ExpoInfoBotSlot } from "@/components/expo-bot-slot";
import {
  EXPO_LANG_LINE,
  EXPO_LEGAL_LINE,
  EXPO_LEGAL_LINE_EN,
  EXPO_REQUEST_EMAIL,
  EXPO_REQUEST_LINE,
} from "@/config/expos";

/** 모든 전시회 페이지 상단 고정 1줄 — "공식 주최측이 아닌 전시 정보 안내입니다." */
export function ExpoLegalBar({ locale }: { locale: "ko" | "en" }) {
  return (
    <div className="sticky top-16 z-40 border-y border-gold/35 bg-gold-soft/95 backdrop-blur">
      <p className="shell py-2 text-center text-[12.5px] font-extrabold leading-snug tracking-[-0.01em] text-ink sm:text-[13.5px]">
        {EXPO_LEGAL_LINE}
        {locale === "en" ? (
          <span className="mt-0.5 block text-[11px] font-bold text-muted">{EXPO_LEGAL_LINE_EN}</span>
        ) : null}
      </p>
    </div>
  );
}

/** 하단 푸터 — 수정·삭제 요청 창구 1줄 + 안전선 + 다국어 문구 */
export function ExpoLegalFooterBand({ locale, slug }: { locale: "ko" | "en"; slug?: string }) {
  return (
    <div className="mt-10 border-t border-line pt-5 text-center text-[12.5px] leading-relaxed text-muted">
      <p className="font-bold text-ink">
        <a href={`mailto:${EXPO_REQUEST_EMAIL}`} className="hover:underline">
          {EXPO_REQUEST_LINE}
        </a>
      </p>
      <p className="mt-1">
        {EXPO_LEGAL_LINE}
        {locale === "en" ? ` · ${EXPO_LEGAL_LINE_EN}` : ""}
      </p>
      <p className="mt-1">{EXPO_LANG_LINE}</p>
      {slug ? <ExpoInfoBotSlot slug={slug} /> : null}
    </div>
  );
}
