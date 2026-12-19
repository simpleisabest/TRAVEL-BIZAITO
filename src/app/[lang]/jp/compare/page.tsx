import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SourceNote } from "@/components/source-note";
import { JpCompare, type JpCityLive } from "@/components/jp-compare";
import { JpToolHeader, JpToolNav, jpAlternates, jpCanonical } from "../shared";
import { site } from "@/config/site";
import type { JpCityKey } from "@/data/japan";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { jp, jpWeatherOf, jpWeatherToday } from "@/lib/japan";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const title =
    locale === "ko" ? "도쿄 vs 오사카·교토 도시 비교 — 예상 경비·관광 항목·날씨" : "Tokyo vs Osaka & Kyoto — cost, attractions, weather";
  const description =
    locale === "ko"
      ? "도쿄·오사카·교토를 나란히 놓고 예상 경비, 위키데이터 관광 항목 수, 기상청 오늘 날씨, 도쿄에서의 기차 이동 시간, 가기 좋은 계절을 비교합니다. 수치는 수집일 기준 공식 오픈데이터 그대로입니다."
      : "Compare Tokyo, Osaka and Kyoto: estimated cost, Wikidata attractions, today's JMA weather and train time from Tokyo.";
  return {
    title,
    description,
    alternates: jpAlternates(locale, "compare"),
    openGraph: {
      title,
      description,
      url: `${site.url}${jpCanonical(locale, "compare")}`,
      siteName: site.name,
      images: [{ url: "/blog-images/jp-1.jpg", width: 1400, height: 900, alt: locale === "ko" ? "도쿄·오사카·교토 비교" : "Tokyo, Osaka and Kyoto compared" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/blog-images/jp-1.jpg"] },
  };
}

function liveFor(cityId: JpCityKey): JpCityLive {
  const w = jpWeatherOf(cityId);
  const sum = w ? jpWeatherToday(w) : null;
  const day0 = w?.weathers?.[0];
  return {
    wikiCount: jp.wikidata[cityId].length,
    weather:
      sum && w
        ? {
            textKo: day0?.weatherKo || "—",
            textEn: day0?.weatherEn || "—",
            max: sum.today.max,
            min: sum.today.min,
            pop: sum.popToday,
          }
        : null,
  };
}

export default async function JpComparePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDict(locale);
  const rateKrw = jp.rate?.krw ?? null;

  const live: Record<JpCityKey, JpCityLive> = {
    tokyo: liveFor("tokyo"),
    osaka: liveFor("osaka"),
    kyoto: liveFor("kyoto"),
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP", item: `${site.url}/${locale}/` },
        { "@type": "ListItem", position: 2, name: locale === "ko" ? "일본" : "Japan", item: `${site.url}/${locale}/jp/` },
        { "@type": "ListItem", position: 3, name: locale === "ko" ? "도시 비교기" : "City comparer", item: `${site.url}/${locale}/jp/compare/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: locale === "ko" ? "도쿄·오사카·교토 도시 비교기" : "Tokyo, Osaka & Kyoto city comparer",
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      url: `${site.url}/${locale}/jp/compare/`,
      inLanguage: locale,
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: locale === "ko" ? "도쿄와 교토 중 처음 여행은 어디가 좋나요?" : "First trip: Tokyo or Kyoto?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              locale === "ko"
                ? "쇼핑·전시·대도시 분위기를 원하면 도쿄, 사찰·정원·골목을 걷는 여행을 원하면 교토가 잘 맞습니다. 위 비교기에서 예상 경비와 위키데이터 관광 항목 수, 오늘 날씨를 나란히 볼 수 있습니다."
                : "Tokyo suits shopping, museums and big-city energy; Kyoto suits temples, gardens and lanes. The comparer lines up cost, Wikidata attraction counts and today's weather.",
          },
        },
        {
          "@type": "Question",
          name: locale === "ko" ? "도쿄에서 오사카·교토까지 얼마나 걸리나요?" : "How long from Tokyo to Osaka or Kyoto?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              locale === "ko"
                ? "도쿄역에서 신오사카역까지 신칸센(노조미)으로 약 2시간 30분, 교토역까지 약 2시간 10분입니다. 오사카와 교토는 서로 30분 안쪽입니다."
                : "About 2h30m from Tokyo Station to Shin-Osaka by Nozomi shinkansen and about 2h10m to Kyoto; Osaka and Kyoto are under 30 minutes apart.",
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
          tool="compare"
          title={locale === "ko" ? "도쿄 vs 오사카·교토 도시 비교" : "Tokyo vs Osaka & Kyoto — city comparer"}
          intro={
            locale === "ko"
              ? "두 도시를 골라 예상 경비, 위키데이터 관광 항목 수, 기상청 오늘 날씨, 도쿄에서의 기차 이동 시간, 가기 좋은 달을 나란히 놓고 비교하세요."
              : "Pick two cities and line up estimated cost, Wikidata attractions, today's JMA weather, train time from Tokyo and the best months."
          }
        />

        <JpCompare locale={locale} live={live} rateKrw={rateKrw} />

        <JpToolNav locale={locale} current="compare" />

        <SourceNote
          locale={locale}
          generatedAt={jp.generatedAt}
          items={[
            { id: "wikidata", ko: `Data from Wikidata (CC0) — 도쿄 ${jp.stats.wikidataByCity.tokyo} · 오사카 ${jp.stats.wikidataByCity.osaka} · 교토 ${jp.stats.wikidataByCity.kyoto}건`, en: `Data from Wikidata (CC0) — Tokyo ${jp.stats.wikidataByCity.tokyo} · Osaka ${jp.stats.wikidataByCity.osaka} · Kyoto ${jp.stats.wikidataByCity.kyoto}`, url: "https://www.wikidata.org/" },
            { id: "jma", ko: "출처: 기상청(気象庁) 예보 JSON", en: "Source: Japan Meteorological Agency (JMA) forecast JSON", url: "https://www.jma.go.jp/bosai/forecast/" },
            { id: "tokyo", ko: "출처: 도쿄도 오픈 API (CC BY 4.0)", en: "Source: Tokyo Open API (CC BY 4.0)", url: "https://portal.data.metro.tokyo.lg.jp/opendata-api/" },
            ...(jp.rate
              ? [{ id: "rate", ko: `환율: Frankfurter (ECB 기준환율) ${jp.rate.date} · 1엔 = ${jp.rate.krw}원`, en: `Rate: Frankfurter (ECB reference rate) ${jp.rate.date} · 1 JPY = ${jp.rate.krw} KRW`, url: jp.rate.sourceUrl }]
              : []),
          ]}
        />
      </div>
    </PageShell>
  );
}
