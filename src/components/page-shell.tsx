import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HtmlLang } from "@/components/html-lang";
import { countries } from "@/data/countries";
import type { Dictionary, Locale } from "@/i18n";
import { localeMeta } from "@/i18n";

/** 모든 페이지의 공통 껍데기 — 헤더(투명/고정) + 본문 + 패밀리 푸터 */
export function PageShell({
  locale,
  dict,
  variant = "page",
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  variant?: "home" | "page";
  children: React.ReactNode;
}) {
  const targets = countries.map((country) => ({
    code: country.code,
    name: country.name[locale],
    nameLocal: country.nameLocal,
    flag: country.flag,
  }));

  const labels = {
    home: dict.nav.home,
    guides: dict.nav.guides,
    deals: dict.nav.deals,
    events: dict.nav.events,
    blog: dict.nav.blog,
    login: dict.nav.login,
    search: dict.nav.search,
    searchPlaceholder: dict.nav.searchPlaceholder,
    searchEmpty: dict.nav.searchEmpty,
    menu: dict.nav.menu,
    language: dict.nav.language,
    theme: dict.nav.theme,
    // 여행 DB(수집 데이터) 화면은 한국어로만 연다.
    radar: locale === "ko" ? "여행 DB" : undefined,
  };

  return (
    <>
      <HtmlLang lang={localeMeta[locale].htmlLang} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        {locale === "ko" ? "본문으로 바로가기" : "Skip to content"}
      </a>
      <SiteHeader locale={locale} labels={labels} targets={targets} variant={variant} />
      <main id="main" className={variant === "home" ? "" : "pt-16"}>
        {children}
      </main>
      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
