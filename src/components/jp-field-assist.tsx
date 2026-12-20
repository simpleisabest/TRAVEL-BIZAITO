"use client";

import { useCallback, useState } from "react";
import { jpFieldPrompts, jpMomoseeUrl } from "@/data/japan";

type DolphinyApi = { ask?: (text: string) => void; open?: () => void };

/**
 * 2026-12-20 대표님 긴급 지시 — 2027-01-01 00:00 공개 전까지 돌피니 현장 비서(안내봇) 비노출.
 * 2027-01-01 00:00 정시에 이 값만 true로 바꾸면 그대로 다시 켜진다.
 */
const SHOW_DOLPHINY_FIELD_ASSIST = false;

/**
 * 돌피니 현장 비서 + 모모씨 일정표 연결 버튼.
 * - 돌피니 위젯은 루트 레이아웃에서 `autoaction.site/dolphiny.js` 로 이미 불러온다.
 *   버튼을 누르면 위젯을 열고 일본 여행 질문을 바로 보낸다. 위젯이 없으면 새 창으로 연다.
 * - 모모씨(MOMOSEE)는 말로 쓰는 AI 플래너 `chatdolpini.com/planner/` 로 연결한다.
 */
export function JpFieldAssist({ locale }: { locale: "ko" | "en" }) {
  const [opened, setOpened] = useState(false);

  const askDolphiny = useCallback(() => {
    const api = (window as unknown as { dolphiny?: DolphinyApi }).dolphiny;
    if (api?.ask) {
      api.ask(jpFieldPrompts[locale]);
      setOpened(true);
      return;
    }
    if (api?.open) {
      api.open();
      setOpened(true);
      return;
    }
    window.open("https://chatdolpini.com/", "_blank", "noopener,noreferrer");
  }, [locale]);

  // 2027-01-01 00:00 공개 전까지 돌피니 현장 비서 섹션 비노출 (SHOW_DOLPHINY_FIELD_ASSIST = true 로 바꾸면 즉시 복구)
  if (!SHOW_DOLPHINY_FIELD_ASSIST) return null;

  return (
    <section id="field-assist" aria-labelledby="jp-field-assist-heading" className="panel mt-8 p-4 md:p-5">
      <p className="eyebrow">DOLPINI FIELD ASSISTANT</p>
      <h2 id="jp-field-assist-heading" className="mt-1.5 text-[20px] font-extrabold leading-snug text-ink md:text-[22px]">
        {locale === "ko" ? "현장에서 바로 묻는 돌피니 · 일정은 모모씨로" : "Ask Dolpini on the ground · keep the plan in Momosee"}
      </h2>
      <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
        {locale === "ko"
          ? "길을 잃었을 때, 일본어 회화가 필요할 때 돌피니 현장 비서를 부르세요. 만든 일정은 모모씨(MOMOSEE) 일정표에 그대로 옮길 수 있습니다."
          : "Lost on the street or need a Japanese phrase? Call the Dolpini field assistant. When the plan is ready, carry it into the Momosee planner."}
      </p>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <button type="button" onClick={askDolphiny} className="btn btn-gold w-full !min-h-12 !text-[15px]" aria-live="polite">
          <span aria-hidden="true">🐬</span>
          {opened ? (locale === "ko" ? "돌피니가 열렸어요" : "Dolpini is open") : locale === "ko" ? "돌피니 현장 비서 부르기" : "Open the Dolpini field assistant"}
        </button>
        <a
          href={jpMomoseeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line w-full !min-h-12 !text-[15px]"
        >
          <span aria-hidden="true">🗓️</span>
          {locale === "ko" ? "모모씨(MOMOSEE) 일정표 만들기" : "Plan it in Momosee (MOMOSEE)"}
        </a>
      </div>
      <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
        {locale === "ko"
          ? "돌피니는 이 사이트 오른쪽 아래 위젯으로도 열 수 있습니다. 모모씨는 새 창에서 열립니다."
          : "Dolphini also opens from the widget at the bottom right of this site. Momosee opens in a new window."}
      </p>
    </section>
  );
}
