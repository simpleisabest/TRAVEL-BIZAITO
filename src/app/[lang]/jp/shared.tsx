import Link from "next/link";
import { locales, type Locale } from "@/i18n";
import { jpTools, type JpToolKey } from "@/data/japan";

/** /{lang}/jp/ 아래 5종 도구의 hreflang·canonical 경로 */
export function jpPaths(sub = ""): { canonical: string; languages: Record<string, string> } {
  const tail = sub ? `${sub.replace(/^\/|\/$/g, "")}/` : "";
  return {
    canonical: `/ko/jp/${tail}`,
    languages: Object.fromEntries(
      locales.map((code) => [code, `/${code}/jp/${tail}`]).concat([["x-default", `/ko/jp/${tail}`]]),
    ),
  };
}

export function jpCanonical(locale: Locale, sub = ""): string {
  const tail = sub ? `${sub.replace(/^\/|\/$/g, "")}/` : "";
  return `/${locale}/jp/${tail}`;
}

export function jpAlternates(locale: Locale, sub = "") {
  const tail = sub ? `${sub.replace(/^\/|\/$/g, "")}/` : "";
  return {
    canonical: `/${locale}/jp/${tail}`,
    languages: Object.fromEntries(
      locales.map((code) => [code, `/${code}/jp/${tail}`]).concat([["x-default", `/ko/jp/${tail}`]]),
    ),
  };
}

export function JpBreadcrumb({
  locale,
  trail,
  tone = "default",
}: {
  locale: Locale;
  trail: { href?: string; label: string }[];
  tone?: "default" | "light";
}) {
  const base = tone === "light" ? "text-white/80" : "text-muted";
  const link = tone === "light" ? "hover:text-white" : "hover:text-ink";
  const current = tone === "light" ? "text-white font-semibold" : "text-ink";
  return (
    <nav aria-label={locale === "ko" ? "현재 위치" : "Breadcrumb"} className={`flex flex-wrap items-center gap-1.5 text-[12.5px] ${base}`}>
      {trail.map((entry, index) => (
        <span key={`${entry.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 && <span aria-hidden="true">/</span>}
          {entry.href ? (
            <Link href={entry.href} className={link}>
              {entry.label}
            </Link>
          ) : (
            <span className={current}>{entry.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** 도구 페이지 상단 공통 헤더 — 빵길 · 번호 · 제목 · 소개 */
export function JpToolHeader({
  locale,
  tool,
  title,
  intro,
}: {
  locale: Locale;
  tool: JpToolKey;
  title: string;
  intro: string;
}) {
  const meta = jpTools.find((t) => t.key === tool)!;
  return (
    <header className="mt-5">
      <JpBreadcrumb
        locale={locale}
        trail={[
          { href: `/${locale}/`, label: locale === "ko" ? "홈" : "Home" },
          { href: `/${locale}/jp/`, label: locale === "ko" ? "일본" : "Japan" },
          { label: meta.title[locale] },
        ]}
      />
      <p className="eyebrow mt-5">
        JAPAN · TOOL {meta.no}
      </p>
      <h1 className="display mt-2 max-w-[26ch] text-[30px] leading-[1.15] text-ink md:text-[42px]">{title}</h1>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{intro}</p>
    </header>
  );
}

/** 다른 도구로 이어지는 크로스 링크 */
export function JpToolNav({ locale, current }: { locale: Locale; current: JpToolKey }) {
  const others = jpTools.filter((t) => t.key !== current);
  return (
    <section className="mt-12 border-t border-line pt-5" aria-label={locale === "ko" ? "다른 일본 도구" : "Other Japan tools"}>
      <p className="text-[13px] font-extrabold text-ink">{locale === "ko" ? "다음에 이어서" : "Continue with"}</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        <li>
          <Link
            href={`/${locale}/jp/`}
            className="flex items-center justify-between gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-3 text-[14px] font-bold text-ink transition hover:border-gold"
          >
            <span>🇯🇵 {locale === "ko" ? "일본 여행 허브" : "Japan travel hub"}</span>
            <span className="text-gold" aria-hidden="true">→</span>
          </Link>
        </li>
        {others.map((t) => (
          <li key={t.key}>
            <Link
              href={`/${locale}/jp/${t.key}/`}
              className="flex items-center justify-between gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-3 text-[14px] font-bold text-ink transition hover:border-gold"
            >
              <span className="min-w-0">
                <span className="mr-1.5 text-[11.5px] font-extrabold tracking-[0.12em] text-gold">{t.no}</span>
                {t.title[locale]}
              </span>
              <span className="shrink-0 text-gold" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
