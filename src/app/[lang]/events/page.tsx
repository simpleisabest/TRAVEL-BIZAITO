import type { Metadata } from "next";
import Link from "next/link";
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
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={lang === "ko" ? "/festivals/" : "/en/festivals/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 대표 축제 42곳 가이드 보기 →" : "Korea festival guide — 42 festivals →"}
          </Link>
          <Link
            href={lang === "ko" ? "/expos/" : "/en/expos/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 주요 전시회·박람회 30곳 가이드 보기 →" : "Korea exhibition guide — 30 expos →"}
          </Link>
          <Link
            href={lang === "ko" ? "/markets/" : "/en/markets/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 전통시장·야시장 12곳 가이드 보기 →" : "Korea traditional & night market guide — 12 markets →"}
          </Link>
          <Link
            href={lang === "ko" ? "/hotspots/" : "/en/hotspots/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "서울·전국 핫플 거리 12곳 가이드 보기 →" : "Korea hotspot streets guide — 12 places →"}
          </Link>
          <Link
            href={lang === "ko" ? "/venues/" : "/en/venues/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 콘서트장·경기장·공연장 12곳 가이드 보기 →" : "Korea arenas, stadiums & theaters — 12 venues →"}
          </Link>
          <Link
            href={lang === "ko" ? "/hubs/" : "/en/hubs/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 KTX역·공항·터미널·크루즈 12곳 가이드 보기 →" : "Korea transport hubs guide — 12 stations, airports & terminals →"}
          </Link>
          <Link
            href={lang === "ko" ? "/parks/" : "/en/parks/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 국립공원·해수욕장·스키장 12곳 가이드 보기 →" : "Korea national parks, beaches & ski resorts — 12 places →"}
          </Link>
          <Link
            href={lang === "ko" ? "/campus/" : "/en/campus/"}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[13px] font-extrabold text-ink transition hover:border-gold hover:text-gold"
          >
            {lang === "ko" ? "전국 대형 종합병원·대학 캠퍼스 12곳 가이드 보기 →" : "Korea major hospitals & university campuses — 12 places →"}
          </Link>
        </div>
        <EventsExplorer locale={lang} dict={dict} festivals={festivals} campsites={campsites} trails={trails} />
      </div>
    </PageShell>
  );
}
