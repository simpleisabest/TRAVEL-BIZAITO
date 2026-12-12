import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { GuideIndex } from "@/components/guide-index";
import { countries } from "@/data/countries";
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
    title: dict.guides.title,
    description: dict.guides.metaDescription ?? dict.guides.subtitle,
    alternates: {
      canonical: `/${locale}/guides/`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}/guides/`])),
    },
  };
}

export default async function GuidesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDict(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.guides.title,
    itemListElement: countries.map((country, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: country.name[lang],
      url: `${site.url}/${lang}/${country.code}/`,
    })),
  };

  return (
    <PageShell locale={lang} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-10 md:py-14">
        <p className="eyebrow">{dict.guides.step}</p>
        <h1 className="display mt-2 max-w-[24ch] text-[32px] md:text-[44px]">{dict.guides.title}</h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{dict.guides.subtitle}</p>
        <GuideIndex locale={lang} dict={dict} countries={countries} />
      </div>
    </PageShell>
  );
}
