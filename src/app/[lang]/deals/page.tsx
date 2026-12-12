import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { DealsExplorer } from "@/components/deals-explorer";
import { countries } from "@/data/countries";
import { deals } from "@/data/deals";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const dict = getDict(locale);
  return {
    title: dict.deals.title,
    description: dict.deals.subtitle,
    alternates: {
      canonical: `/${locale}/deals/`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}/deals/`])),
    },
  };
}

export default async function DealsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <PageShell locale={lang} dict={dict}>
      <div className="shell py-10 md:py-14">
        <p className="eyebrow">{dict.deals.step}</p>
        <h1 className="display mt-2 max-w-[26ch] text-[32px] md:text-[44px]">{dict.deals.title}</h1>
        <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted">{dict.deals.subtitle}</p>
        <p className="mt-3 max-w-3xl border-l-2 border-gold pl-3 text-[12px] leading-relaxed text-muted">{dict.deals.codeNote}</p>
        <Link
          href={`/${lang}/#toolkit`}
          className="mt-3 inline-block text-[12.5px] font-bold text-gold hover:underline"
        >
          {dict.toolkit.step} · {dict.toolkit.title} →
        </Link>

        <DealsExplorer locale={lang} dict={dict} deals={deals} countries={countries} />

        <p className="mt-6 max-w-4xl text-[12px] leading-relaxed text-muted">{dict.deals.memoHint}</p>
        <p className="mt-4 max-w-4xl border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted">
          {site.affiliateNote[lang]}
        </p>
      </div>
    </PageShell>
  );
}
