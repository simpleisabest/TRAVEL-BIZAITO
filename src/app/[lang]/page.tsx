import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { getDict, isLocale, localeMeta, locales, type Locale } from "@/i18n";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const dict = getDict(locale);
  const path = `/${locale}/`;
  return {
    title: `${site.name} — ${site.tagline[locale]}`,
    description: site.description[locale],
    alternates: {
      canonical: path,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}/`]).concat([["x-default", "/ko/"]])),
    },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      url: `${site.url}${path}`,
      siteName: site.name,
      title: `${site.name} — ${site.tagline[locale]}`,
      description: site.description[locale],
      images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — ${site.tagline[locale]}`,
      description: site.description[locale],
      images: ["/icons/icon-512.png"],
    },
    other: { "og:title": dict.hero.title },
  };
}

export default async function LocaleHomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <HomePage locale={lang} dict={getDict(lang)} month={new Date().getMonth() + 1} />;
}
