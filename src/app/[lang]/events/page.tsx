import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { EventsExplorer } from "@/components/events-explorer";
import { festivals } from "@/data/festivals";
import { campsites, trails } from "@/data/camping";
import { getDict, isLocale, locales, type Locale } from "@/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const dict = getDict(locale);
  return {
    title: dict.events.title,
    description: dict.events.metaDescription ?? dict.events.subtitle,
    alternates: {
      canonical: `/${locale}/events/`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}/events/`])),
    },
  };
}

export default async function EventsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <PageShell locale={lang} dict={dict}>
      <div className="shell py-10 md:py-14">
        <p className="eyebrow">{dict.events.step}</p>
        <h1 className="display mt-2 max-w-[26ch] text-[32px] md:text-[44px]">{dict.events.title}</h1>
        <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted">{dict.events.subtitle}</p>
        <EventsExplorer locale={lang} dict={dict} festivals={festivals} campsites={campsites} trails={trails} />
      </div>
    </PageShell>
  );
}
