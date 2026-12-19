import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SourceNote } from "@/components/source-note";
import { JpBudget } from "@/components/jp-budget";
import { JpToolHeader, JpToolNav, jpAlternates, jpCanonical } from "../shared";
import { site } from "@/config/site";
import { getCountry } from "@/data/countries";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { formatKrw } from "@/lib/format";
import { jp, jpDateLabel } from "@/lib/japan";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const title =
    locale === "ko" ? "일본 여행 예산·일정 계산기 — 항공·숙소·식비 나눠 계산" : "Japan trip budget & itinerary calculator";
  const description =
    locale === "ko"
      ? "일수·인원·스타일을 고르면 일본 여행 경비를 항공·숙소·식비·교통·액티비티·예비비로 나눠 1인 기준으로 계산하고, 날짜별 일정 뼈대까지 보여 드립니다. ECB 기준환율로 엔화 환산까지."
      : "Split Japan trip costs into flights, stays, food, transport and activities per person, with a day-by-day outline and yen conversion.";
  return {
    title,
    description,
    alternates: jpAlternates(locale, "budget"),
    openGraph: {
      title,
      description,
      url: `${site.url}${jpCanonical(locale, "budget")}`,
      siteName: site.name,
      images: [{ url: "/blog-images/jp-1.jpg", width: 1400, height: 900, alt: locale === "ko" ? "일본 여행 예산 계산기" : "Japan trip budget calculator" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/blog-images/jp-1.jpg"] },
  };
}

export default async function JpBudgetPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDict(locale);
  const country = getCountry("jp")!;
  const rate = jp.rate;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP", item: `${site.url}/${locale}/` },
        { "@type": "ListItem", position: 2, name: locale === "ko" ? "일본" : "Japan", item: `${site.url}/${locale}/jp/` },
        { "@type": "ListItem", position: 3, name: locale === "ko" ? "예산·일정 계산기" : "Budget & itinerary calculator", item: `${site.url}/${locale}/jp/budget/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: locale === "ko" ? "일본 여행 예산·일정 계산기" : "Japan trip budget & itinerary calculator",
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      url: `${site.url}/${locale}/jp/budget/`,
      inLanguage: locale,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: locale === "ko" ? "일본 여행 예산은 어떻게 계산하나요?" : "How is the Japan budget calculated?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              locale === "ko"
                ? "일본 1인 기준 단가 시드(항공·숙소 1박·식비 1일·교통 1일·액티비티 1일)에 여행 스타일 배수(알뜰·균형·여유)와 일수·인원을 적용하고, 예비비 8%를 더해 항목별로 보여 드립니다."
                : "Per-person base rates for Japan (flight, nightly lodging, daily food, transport and activities) are scaled by travel style (save, balanced, easy), days and party, then an 8% buffer is added and shown by category.",
          },
        },
        {
          "@type": "Question",
          name: locale === "ko" ? "엔화 환산은 어떤 환율을 쓰나요?" : "Which exchange rate is used for yen?",
          acceptedAnswer: {
            "@type": "Answer",
            text: rate
              ? locale === "ko"
                ? `ECB 기준환율을 제공하는 Frankfurter에서 수집한 ${rate.date} 기준 1엔 = ${rate.krw}원을 씁니다. 수집일은 페이지 하단에 적습니다.`
                : `The ECB reference rate via Frankfurter: 1 JPY = ${rate.krw} KRW as of ${rate.date}, shown at the bottom of the page.`
              : "—",
          },
        },
      ],
    },
  ];

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-8 md:py-12">
        <JpToolHeader
          locale={locale}
          tool="budget"
          title={locale === "ko" ? "일본 여행 예산·일정 계산기" : "Japan trip budget & itinerary calculator"}
          intro={
            locale === "ko"
              ? "일수·인원·스타일을 고르면 항공·숙소·식비·교통·액티비티·예비비를 나눠 1인 기준으로 계산하고, 날짜별 일정 뼈대와 엔화 환산까지 한 화면에 보여 드립니다."
              : "Pick days, party and style to split flights, lodging, food, transport, activities and buffer per person — with a day-by-day outline and a yen conversion on one screen."
          }
        />

        <JpBudget locale={locale} rate={rate} />

        <section className="mt-10">
          <h2 className="text-[19px] font-extrabold text-ink">
            {locale === "ko" ? "이렇게 계산합니다" : "How the numbers are built"}
          </h2>
          <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-muted">
            {locale === "ko"
              ? "일본 기본 단가는 1인 기준 시드값이고, 스타일(알뜰 0.6~0.75배 · 균형 1배 · 여유 1.3~1.8배)을 곱한 뒤 예비비 8%를 더합니다. 아래 단가는 예상치이며 실제 요금은 예약처에서 확인하세요."
              : "Base rates are per person; travel style scales them (save 0.6–0.75×, balanced 1×, easy 1.3–1.8×) and an 8% buffer is added. These are estimates — check real prices at the booking partner."}
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {(
              [
                ["flight", locale === "ko" ? "항공 (한국 출발 왕복)" : "Flights (from Korea, return)", country.budget.flight],
                ["lodging", locale === "ko" ? "숙소 (1박)" : "Stay (per night)", country.budget.lodging],
                ["food", locale === "ko" ? "식비 (1일)" : "Food (per day)", country.budget.food],
                ["transport", locale === "ko" ? "교통 (1일)" : "Transport (per day)", country.budget.transport],
                ["activity", locale === "ko" ? "액티비티 (1일)" : "Activities (per day)", country.budget.activity],
              ] as const
            ).map(([key, label, value]) => (
              <div key={key} className="rounded-[6px] border border-line bg-surface px-3.5 py-3">
                <dt className="text-[11.5px] font-bold text-muted">{label}</dt>
                <dd className="mt-1 text-[17px] font-extrabold text-ink">{formatKrw(value, locale)}</dd>
              </div>
            ))}
          </dl>
          {rate && (
            <p className="mt-3 text-[12px] text-muted">
              {locale === "ko"
                ? `환율: Frankfurter(ECB 기준환율) ${jpDateLabel(rate.date, locale)} · 1엔 = ${rate.krw}원 → 원화 예상액을 엔화로 환산해 함께 보여 드립니다.`
                : `Rate: Frankfurter (ECB reference rate) ${rate.date} · 1 JPY = ${rate.krw} KRW — the won estimate is also shown in yen.`}
            </p>
          )}
        </section>

        <JpToolNav locale={locale} current="budget" />

        <SourceNote
          locale={locale}
          generatedAt={jp.generatedAt}
          items={[
            ...(rate
              ? [{ id: "rate", ko: `환율: Frankfurter (ECB reference rate) · ${rate.date} 기준 1엔 = ${rate.krw}원`, en: `Rate: Frankfurter (ECB reference rate) · 1 JPY = ${rate.krw} KRW on ${rate.date}`, url: rate.sourceUrl }]
              : []),
            { id: "seed", ko: "단가 시드: 비자이토 트립 일본 예산 기본값(1인 기준 추정치)", en: "Base rates: BIZAITO TRIP Japan budget seed (per-person estimates)" },
            { id: "jma-note", ko: "일정 뼈대: 비자이토 트립 일정 시드 + 관심 테마", en: "Itinerary: BIZAITO TRIP day seeds plus selected interests" },
          ]}
        />
      </div>
    </PageShell>
  );
}
