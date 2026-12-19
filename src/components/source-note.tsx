import type { Localized } from "@/i18n";
import { jpDateLabel } from "@/lib/japan";

export type SourceNoteItem = {
  id?: string;
  ko: string;
  en: string;
  url?: string;
};

/**
 * 출처 표기 — 데이터 카드·도구 페이지 하단에 붙는 공통 컴포넌트.
 * 화면에는 보이는 문구(출처·라이선스·수집일)만 두고, 숨은 링크·추적은 넣지 않는다.
 */
export function SourceNote({
  locale,
  items,
  generatedAt,
  title,
  note,
}: {
  locale: "ko" | "en";
  items: SourceNoteItem[];
  generatedAt?: string;
  title?: Localized;
  note?: Localized;
}) {
  const heading = title ?? { ko: "출처 · 라이선스", en: "Sources & licenses" };
  const defaultNote: Localized = {
    ko: "이 페이지의 수치는 위 공식 오픈데이터에서 수집한 값 그대로입니다. 규정·요금·운영시간처럼 바뀔 수 있는 값은 출발 전 공식 안내로 확인하세요.",
    en: "Figures on this page are exactly what the official open data above returned. Rules, fares and hours can change — confirm with official sources before you go.",
  };
  const footer = note ?? defaultNote;

  return (
    <section className="mt-12 border-t border-line pt-5" aria-labelledby="source-note-heading">
      <h2 id="source-note-heading" className="text-[13px] font-extrabold tracking-[0.02em] text-ink">
        {heading[locale]}
      </h2>
      <ul className="mt-2.5 space-y-1.5">
        {items.map((item, index) => (
          <li key={item.id ?? `${index}-${item.ko.slice(0, 12)}`} className="text-[12px] leading-relaxed text-muted">
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-2 hover:text-ink">
                {locale === "ko" ? item.ko : item.en}
              </a>
            ) : (
              (locale === "ko" ? item.ko : item.en)
            )}
          </li>
        ))}
      </ul>
      {generatedAt && (
        <p className="mt-2.5 text-[12px] font-semibold text-ink">
          {locale === "ko" ? "수집일" : "Collected"}: {jpDateLabel(generatedAt, locale)} ·{" "}
          <span className="font-normal text-muted">{locale === "ko" ? "공식 API에서 키 없이 수집" : "collected key-free from official APIs"}</span>
        </p>
      )}
      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{footer[locale]}</p>
    </section>
  );
}
