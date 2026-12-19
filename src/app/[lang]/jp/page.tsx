import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SourceNote } from "@/components/source-note";
import { JpEmergencyCard } from "@/components/jp-emergency-card";
import { JpFieldAssist } from "@/components/jp-field-assist";
import { site } from "@/config/site";
import { getCountry } from "@/data/countries";
import { festivalsForCountry } from "@/data/festivals";
import { jpTools, jpGuideFaq } from "@/data/japan";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { formatKrwShort } from "@/lib/format";
import { buildChecklist, buildItinerary, planBudget } from "@/lib/trip-engine";
import {
  jp,
  jpDateLabel,
  jpPickPoints,
  jpPointMapUrl,
  jpSourceStatusLabel,
  jpTimeLabel,
  jpWeatherOf,
  jpWeatherToday,
  JP_REGIONS,
} from "@/lib/japan";
import { jpAlternates, jpCanonical, JpBreadcrumb } from "./shared";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const title =
    locale === "ko"
      ? "일본 여행 가이드 — 예산·입국·도시 비교·긴급 번호"
      : "Japan travel guide — cost, entry, cities, emergency numbers";
  const description =
    locale === "ko"
      ? `일본 여행 예산 계산기, 입국·준비물 자가진단, 도쿄·오사카·교토 도시 비교, 맞춤 체크리스트, 현지 가이드를 한 곳에. 도쿄도 오픈 API·기상청·국토지리원·Wikidata에서 키 없이 수집한 공식 데이터 ${jp.stats.tokyoPoints + jp.stats.prefectures + jp.stats.wikidata + jp.stats.mountains}건을 그대로 보여 드립니다.`
      : `Japan budget calculator, entry check, Tokyo·Osaka·Kyoto comparer, checklist and local guide — with official open data collected key-free.`;
  return {
    title,
    description,
    alternates: jpAlternates(locale),
    openGraph: {
      type: "article",
      title,
      description,
      url: `${site.url}${jpCanonical(locale)}`,
      siteName: site.name,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [{ url: "/blog-images/jp-1.jpg", width: 1400, height: 900, alt: locale === "ko" ? "일본" : "Japan" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/blog-images/jp-1.jpg"] },
  };
}

const REGION_LABEL = (id: string, locale: Locale) => JP_REGIONS.find((r) => r.id === id)?.[locale] ?? id;

export default async function JapanHubPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDict(locale);
  const country = getCountry("jp");
  if (!country) notFound();

  const budget = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "balanced", themes: [] });
  const itinerary = buildItinerary(country, 4, []);
  const checklist = buildChecklist(country);
  const festivals = festivalsForCountry("jp");
  const featuredPoints = jpPickPoints(jp.points, 12);

  const facts = [
    { label: locale === "ko" ? "수도" : "Capital", value: country.capital[locale] },
    { label: locale === "ko" ? "통화" : "Currency", value: `${country.currency.code} ${country.currency.symbol}` },
    { label: locale === "ko" ? "언어" : "Language", value: country.languages[locale] },
    { label: locale === "ko" ? "시차" : "Time zone", value: country.timezone[locale] },
    { label: locale === "ko" ? "전압·플러그" : "Plug", value: `${country.plug.shape} · ${country.plug.volt}` },
    { label: locale === "ko" ? "차량 통행" : "Driving", value: locale === "ko" ? "좌측 통행" : "Drive on the left" },
  ];

  const stat = [
    { value: jp.stats.prefectures.toLocaleString("ko-KR"), label: locale === "ko" ? "도도부현 (HeartRails)" : "Prefectures (HeartRails)" },
    { value: jp.stats.tokyoPoints.toLocaleString("ko-KR"), label: locale === "ko" ? "도쿄 관광 포인트 (도쿄도 오픈 API)" : "Tokyo tourism points (Tokyo Open API)" },
    { value: jp.stats.tokyoDatasetsTotal.toLocaleString("ko-KR"), label: locale === "ko" ? "도쿄도 데이터셋 (CKAN)" : "Tokyo datasets (CKAN)" },
    { value: jp.stats.egovDatasetsTotal.toLocaleString("ko-KR"), label: locale === "ko" ? "e-Gov 데이터셋" : "e-Gov datasets" },
    { value: jp.stats.wikidata.toLocaleString("ko-KR"), label: locale === "ko" ? "위키데이터 관광 항목" : "Wikidata attractions" },
    { value: jp.stats.mountains.toLocaleString("ko-KR"), label: locale === "ko" ? "국토지리원 표고 실측" : "GSI elevations" },
  ];

  const pointsByWard = [...new Set(jp.points.map((p) => p.ward))];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP", item: `${site.url}/${locale}/` },
        { "@type": "ListItem", position: 2, name: locale === "ko" ? "일본" : "Japan", item: `${site.url}/${locale}/jp/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: locale === "ko" ? "일본" : "Japan",
      description: country.intro[locale],
      touristType: country.strengths,
      address: { "@type": "PostalAddress", addressCountry: "JP" },
      url: `${site.url}/${locale}/jp/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: jpGuideFaq.map((entry) => ({
        "@type": "Question",
        name: entry.q[locale],
        acceptedAnswer: { "@type": "Answer", text: entry.a[locale] },
      })),
    },
  ];

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 히어로 */}
      <section className="relative isolate flex min-h-[400px] items-end overflow-hidden md:min-h-[480px]">
        <Image src={country.photos[0]} alt={country.name[locale]} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/92 via-black/62 to-black/30" />
        <div className="shell pb-8 pt-24">
          <div className="text-white/80">
            <JpBreadcrumb
              locale={locale}
              tone="light"
              trail={[
                { href: `/${locale}/`, label: locale === "ko" ? "홈" : "Home" },
                { href: `/${locale}/guides/`, label: locale === "ko" ? "나라별 가이드" : "Country guides" },
                { label: locale === "ko" ? "일본" : "Japan" },
              ]}
            />
          </div>
          <p className="mt-3 text-[11.5px] font-extrabold uppercase tracking-[0.24em] text-[#f0cf94]">
            JAPAN · 日本 · JP · 47 PREFECTURES
          </p>
          <h1 className="display mt-2 text-[42px] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.45)] md:text-[64px]">
            {locale === "ko" ? "일본" : "Japan"}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/90 md:text-[17px]">{country.tagline[locale]}</p>
          <p className="mt-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-black/40 px-3 py-1.5 text-[12px] font-semibold text-white/90 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7fd08a]" aria-hidden="true" />
            {locale === "ko"
              ? `무키 공식 오픈데이터 ${jp.stats.sourcesTotal}종 · 수집일 ${jpDateLabel(jp.generatedAt, locale)}`
              : `${jp.stats.sourcesTotal} key-free official sources · collected ${jpDateLabel(jp.generatedAt, locale)}`}
          </p>
        </div>
      </section>

      {/* 한눈에 */}
      <section className="border-b border-line bg-surface-2/50">
        <div className="shell grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-3 lg:grid-cols-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold">{fact.label}</p>
              <p className="mt-1 text-[13.5px] font-semibold leading-snug">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="shell py-8 md:py-12">
        <p className="max-w-3xl text-[15.5px] leading-[1.85]">{country.intro[locale]}</p>

        {/* 5종 그물망 도구 */}
        <section id="tools" className="mt-10 scroll-mt-20">
          <p className="eyebrow">5 MESH TOOLS</p>
          <h2 className="display mt-2 text-[26px] md:text-[32px]">
            {locale === "ko" ? "일본 여행, 다섯 갈래로 준비합니다" : "Five ways to prepare a Japan trip"}
          </h2>
          <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-muted">
            {locale === "ko"
              ? "예산 계산부터 입국 진단, 도시 비교, 체크리스트, 현지 가이드까지 — 각 도구는 단독 주소로 열리고 서로 이어집니다."
              : "From budget to entry check, city compare, checklist and local guide — each tool has its own address and links to the next."}
          </p>
          <ol className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {jpTools.map((tool) => (
              <li key={tool.key} className="h-full">
                <Link
                  href={`/${locale}/jp/${tool.key}/`}
                  className="group flex h-full flex-col rounded-[8px] border border-line bg-surface p-4 transition hover:border-gold md:p-5"
                >
                  <span className="text-[11.5px] font-extrabold tracking-[0.18em] text-gold">{tool.no}</span>
                  <span className="mt-1.5 text-[18px] font-extrabold leading-snug text-ink group-hover:text-gold md:text-[19px]">
                    {tool.title[locale]}
                  </span>
                  <span className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-muted">{tool.desc[locale]}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-extrabold text-gold">
                    {tool.cta[locale]} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* 긴급 번호 + 돌피니 · 모모씨 */}
        <JpEmergencyCard locale={locale} />
        <JpFieldAssist locale={locale} />

        {/* 공식 오픈데이터 */}
        <section id="opendata" className="mt-12 scroll-mt-20">
          <p className="eyebrow">OPEN DATA RADAR · KEY-FREE</p>
          <h2 className="display mt-2 text-[26px] md:text-[32px]">
            {locale === "ko" ? "키 없이 받는 일본 공식 데이터" : "Official Japanese data, collected without keys"}
          </h2>
          <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-muted">
            {locale === "ko"
              ? "API 키를 하나도 쓰지 않고 공식 기관의 공개 API에서만 수집했습니다. 모든 값에는 수집일과 출처가 붙고, 실패한 출처는 숨기지 않고 상태로 적습니다."
              : "Collected only from official public APIs, with zero API keys. Every figure carries a collection date and source; any failed source is shown as it is."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-y-5 border-y border-line py-5 md:grid-cols-3 lg:grid-cols-6">
            {stat.map((cell) => (
              <div key={cell.label}>
                <p className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-ink md:text-[30px]">{cell.value}</p>
                <p className="mt-1.5 text-[12px] leading-snug text-muted">{cell.label}</p>
              </div>
            ))}
          </div>

          <ul className="mt-4 grid gap-2 md:grid-cols-2">
            {jp.sources.map((source) => (
              <li key={source.id} className="flex items-start justify-between gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-3">
                <div className="min-w-0">
                  <p className="text-[14px] font-extrabold text-ink">{source.name}</p>
                  <p className="mt-0.5 break-words text-[12px] leading-snug text-muted">{source.note ?? source.license}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      source.status === "ok"
                        ? "border-gold/40 bg-gold-soft text-gold"
                        : source.status === "partial"
                          ? "border-line bg-surface-2 text-muted"
                          : "border-danger/40 bg-danger/10 text-danger"
                    }`}
                  >
                    {jpSourceStatusLabel(source.status, locale)}
                  </span>
                  <p className="mt-1 text-[12px] font-bold tabular-nums text-ink">{source.count.toLocaleString("ko-KR")}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 기상청 예보 */}
        <section className="mt-12">
          <p className="eyebrow">JMA FORECAST</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "기상청 예보 — 도쿄·오사카·교토" : "JMA forecast — Tokyo, Osaka, Kyoto"}
          </h2>
          <p className="mt-2 text-[13.5px] text-muted">
            {locale === "ko"
              ? "기상청(気象庁) 예보 JSON을 키 없이 받아 그대로 옮겼습니다. 발표 시각은 각 카드 아래에 적었습니다."
              : "The JMA forecast JSON, key-free, shown as published. Issue time sits under each card."}
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {["tokyo", "osaka", "kyoto"].map((cityId) => {
              const w = jpWeatherOf(cityId);
              if (!w) return null;
              const sum = jpWeatherToday(w);
              const label = locale === "ko" ? w.ko : w.en;
              return (
                <article key={cityId} className="panel p-4">
                  <p className="text-[16px] font-extrabold text-ink">
                    {label} <span className="ml-1 text-[12px] font-normal text-muted">{w.area}</span>
                  </p>
                  {sum && (
                    <>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <div className="rounded-[4px] bg-gold-soft/60 px-3 py-2">
                          <p className="text-[11.5px] font-bold text-muted">{locale === "ko" ? "오늘" : "Today"}</p>
                          <p className="mt-0.5 text-[15px] font-extrabold text-ink">
                            {(locale === "ko" ? sum.today.weatherKo : sum.today.weatherEn) || "—"}
                          </p>
                          <p className="text-[13px] text-muted">
                            {sum.today.max}° / {sum.today.min}°
                          </p>
                        </div>
                        <div className="rounded-[4px] bg-surface-2 px-3 py-2">
                          <p className="text-[11.5px] font-bold text-muted">{locale === "ko" ? "내일" : "Tomorrow"}</p>
                          <p className="mt-0.5 text-[15px] font-extrabold text-ink">
                            {(locale === "ko" ? sum.tomorrow.weatherKo : sum.tomorrow.weatherEn) || "—"}
                          </p>
                          <p className="text-[13px] text-muted">
                            {sum.tomorrow.max}° / {sum.tomorrow.min}°
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-[12px] text-muted">
                        {locale === "ko" ? "강수확률 최대" : "Max rain chance"} · {locale === "ko" ? "오늘" : "today"} {sum.popToday || "—"}% ·{" "}
                        {locale === "ko" ? "내일" : "tomorrow"} {sum.popTomorrow || "—"}%
                      </p>
                    </>
                  )}
                  <p className="mt-1.5 text-[11.5px] text-muted">
                    {locale === "ko" ? "발표" : "Issued"} {jpTimeLabel(w.reportDatetime, locale)} · {w.office}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 도쿄도 오픈 API 관광 포인트 */}
        <section className="mt-12">
          <p className="eyebrow">TOKYO OPEN API · {jp.stats.tokyoPoints} POINTS</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "도쿄도 오픈 API가 준 관광 포인트" : "Tourism points from the Tokyo Open API"}
          </h2>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            {locale === "ko"
              ? `도쿄도 오픈 API의 자치구 ${pointsByWard.length}곳(${pointsByWard.join(" · ")}) 관광 데이터 ${jp.stats.tokyoPoints}건 중 12곳을 골고루 골랐습니다. 설명은 원문(일본어) 그대로입니다.`
              : `12 highlights picked evenly from ${jp.stats.tokyoPoints} tourism points across ${pointsByWard.length} Tokyo wards (${pointsByWard.join(", ")}). Descriptions are the original Japanese text.`}
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPoints.map((point) => (
              <li key={point.id} className="panel flex h-full min-w-0 flex-col p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-gold">
                  {point.ward} {point.category ? `· ${point.category}` : ""}
                </p>
                <h3 className="mt-1 text-[17px] font-extrabold leading-snug text-ink">{point.name}</h3>
                {point.nameEn && <p className="text-[12px] text-muted">{point.nameEn}</p>}
                {point.desc && <p className="mt-1.5 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-muted">{point.desc}</p>}
                {!point.desc && point.address && <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-muted">{point.address}</p>}
                <p className="mt-3 flex flex-wrap items-center gap-3 text-[12px] font-bold">
                  <a href={jpPointMapUrl(point)} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                    {locale === "ko" ? "지도" : "Map"} ↗
                  </a>
                  {point.url && (
                    <a href={point.url} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                      {locale === "ko" ? "원문" : "Source"} ↗
                    </a>
                  )}
                  <Link href={`/${locale}/jp/guide/`} className="text-muted hover:text-ink">
                    {locale === "ko" ? "가이드에서 더 보기" : "More in the guide"}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 국토지리원 표고 */}
        <section className="mt-12">
          <p className="eyebrow">GSI ELEVATION</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "국토지리원 표고 API — 일본의 산" : "GSI elevation API — mountains of Japan"}
          </h2>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            {locale === "ko"
              ? "위키데이터 좌표 지점에 대해 국토지리원 표고 API가 돌려준 해발값(미터)입니다. 정상 높이 공식과는 지점 차이로 조금 다를 수 있습니다."
              : "Elevation returned by the GSI API at each Wikidata coordinate. It can differ slightly from official summit heights because of the exact point."}
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {jp.mountains.map((m) => (
              <li key={m.id} className="rounded-[6px] border border-line bg-surface px-3.5 py-3">
                <p className="text-[15px] font-extrabold text-ink">{locale === "ko" ? m.ko : m.en}</p>
                <p className="text-[11.5px] text-muted">{m.ja}</p>
                <p className="mt-1.5 text-[22px] font-extrabold leading-none tabular-nums text-gold">
                  {m.elevation.toLocaleString("ko-KR")}
                  <span className="ml-0.5 text-[13px] font-bold text-muted">m</span>
                </p>
                <a
                  href={m.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-[11.5px] text-muted underline decoration-line underline-offset-2 hover:text-ink"
                >
                  GSI {m.hsrc || "DEM"}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* 위키데이터 관광 항목 */}
        <section className="mt-12">
          <p className="eyebrow">WIKIDATA · CC0</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "위키데이터가 가리키는 도시별 관광 항목" : "Wikidata attractions by city"}
          </h2>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            {locale === "ko"
              ? `도쿄·오사카·교토 도심 반경 안에서 관광 유형(사찰·신사·성·박물관·산 등)으로 분류된 항목을 위키데이터 WDQS에서 받았습니다. 수집 건수: 도쿄 ${jp.stats.wikidataByCity.tokyo} · 오사카 ${jp.stats.wikidataByCity.osaka} · 교토 ${jp.stats.wikidataByCity.kyoto}.`
              : `Items typed as temples, shrines, castles, museums, mountains and more within each city radius, from the Wikidata Query Service. Collected: Tokyo ${jp.stats.wikidataByCity.tokyo} · Osaka ${jp.stats.wikidataByCity.osaka} · Kyoto ${jp.stats.wikidataByCity.kyoto}.`}
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {(["tokyo", "osaka", "kyoto"] as const).map((cityId) => (
              <div key={cityId} className="panel p-4">
                <h3 className="text-[17px] font-extrabold text-ink">
                  {cityId === "tokyo" ? (locale === "ko" ? "도쿄" : "Tokyo") : cityId === "osaka" ? (locale === "ko" ? "오사카" : "Osaka") : locale === "ko" ? "교토" : "Kyoto"}
                  <span className="ml-2 text-[12px] font-normal text-muted">
                    {jp.wikidata[cityId].length}
                    {locale === "ko" ? "건" : ""}
                  </span>
                </h3>
                <ol className="mt-2 divide-y divide-line border-t border-line">
                  {jp.wikidata[cityId].slice(0, 8).map((item) => (
                    <li key={item.qid} className="flex items-baseline justify-between gap-2 py-2">
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 text-[13.5px] font-semibold leading-snug text-ink hover:text-gold"
                      >
                        {item.name}
                      </a>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-[11.5px] text-muted hover:text-ink"
                      >
                        {locale === "ko" ? "지도" : "map"}
                      </a>
                    </li>
                  ))}
                </ol>
                <Link href={`/${locale}/jp/compare/`} className="mt-2 inline-block text-[12.5px] font-bold text-gold hover:underline">
                  {locale === "ko" ? "도시 비교기에서 나란히 보기 →" : "Compare cities side by side →"}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 47 도도부현 */}
        <section className="mt-12">
          <p className="eyebrow">47 PREFECTURES · HEARTRAILS</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "47개 도도부현" : "The 47 prefectures"}
          </h2>
          <p className="mt-2 text-[13.5px] text-muted">
            {locale === "ko"
              ? "HeartRails Geo API에서 받은 도도부현 목록을 지역별로 묶었습니다."
              : "The prefecture list from the HeartRails Geo API, grouped by region."}
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {JP_REGIONS.map((region) => {
              const list = jp.prefectures.filter((p) => p.region === region.id);
              if (!list.length) return null;
              return (
                <div key={region.id} className="border-t border-line pt-2.5">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-gold">
                    {REGION_LABEL(region.id, locale)} <span className="text-muted">({list.length})</span>
                  </p>
                  <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-[13.5px] font-semibold text-ink">
                    {list.map((p, i) => (
                      <span key={p.ja}>
                        {locale === "ko" ? p.ko : p.en}
                        {i < list.length - 1 && <span className="ml-2 text-muted" aria-hidden="true">·</span>}
                      </span>
                    ))}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 공식 데이터셋 */}
        <section className="mt-12">
          <p className="eyebrow">OPEN DATA CATALOGS</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "공식 데이터셋 — 도쿄도 카탈로그 · e-Gov" : "Official datasets — Tokyo catalog & e-Gov"}
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="text-[16px] font-extrabold text-ink">
                {locale === "ko" ? "도쿄도 오픈데이터 카탈로그" : "Tokyo Open Data Catalog"}
                <span className="ml-2 text-[12px] font-normal text-muted">
                  {locale === "ko" ? `관광 검색 ${jp.stats.tokyoTourismDatasets.toLocaleString("ko-KR")}건` : `${jp.stats.tokyoTourismDatasets.toLocaleString("en-US")} tourism hits`}
                </span>
              </h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {jp.datasets.tokyo.map((ds) => (
                  <li key={ds.id} className="py-2.5">
                    <a href={ds.url} target="_blank" rel="noopener noreferrer" className="text-[13.5px] font-bold leading-snug text-ink hover:text-gold">
                      {ds.title}
                    </a>
                    <p className="mt-0.5 text-[11.5px] text-muted">
                      {ds.org} · {ds.modified}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[16px] font-extrabold text-ink">
                e-Gov
                <span className="ml-2 text-[12px] font-normal text-muted">
                  {locale === "ko" ? `運輸・観光 검색 ${jp.stats.egovTourismDatasets.toLocaleString("ko-KR")}건` : `${jp.stats.egovTourismDatasets.toLocaleString("en-US")} transport & tourism hits`}
                </span>
              </h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {jp.datasets.egov.map((ds) => (
                  <li key={ds.id} className="py-2.5">
                    <a href={ds.url} target="_blank" rel="noopener noreferrer" className="text-[13.5px] font-bold leading-snug text-ink hover:text-gold">
                      {ds.title}
                    </a>
                    <p className="mt-0.5 text-[11.5px] text-muted">
                      {ds.org} · {ds.modified}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 먼저 볼 곳 · 일정 · 입국 · 체크리스트 */}
        <section className="mt-12">
          <p className="eyebrow">WHERE TO START</p>
          <h2 className="display mt-2 text-[26px]">
            {locale === "ko" ? "일본에서 먼저 볼 곳" : "Where to start in Japan"}
          </h2>
          <p className="mt-2 text-[13px] text-muted">{dict.country.highlightsSub}</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {country.highlights.map((spot) => (
              <li key={spot.name.ko} className="grid gap-1 py-4 sm:grid-cols-[1fr_1.3fr] sm:gap-6">
                <div>
                  <p className="text-[15.5px] font-extrabold">{spot.name[locale]}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{spot.area[locale]}</p>
                </div>
                <p className="text-[13.5px] leading-relaxed text-muted">{spot.why[locale]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
          <div>
            <p className="eyebrow">3박 4일 초안</p>
            <h2 className="display mt-2 text-[24px]">
              {locale === "ko" ? "일본 3박 4일 일정 뼈대" : "A 4-day Japan outline"}
            </h2>
            <ol className="mt-4">
              {itinerary.map((day) => (
                <li key={day.day} className="border-t border-line py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold">DAY {day.day}</span>
                    <h3 className="text-[15.5px] font-extrabold">{day.title[locale]}</h3>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {day.items.map((item, i) => (
                      <li key={i} className="grid grid-cols-[46px_1fr] gap-2">
                        <span className="text-[12px] font-bold tabular-nums text-muted">{item.time}</span>
                        <span className="text-[13.5px] leading-snug">
                          {item.title[locale]}
                          {item.note && <span className="mt-0.5 block text-[11.5px] text-muted">{item.note[locale]}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <Link href={`/${locale}/jp/budget/`} className="btn btn-gold mt-4">
              {locale === "ko" ? "일수·인원 바꿔 다시 계산" : "Recalculate for your dates"} →
            </Link>
          </div>

          <aside>
            <div className="panel p-4">
              <p className="eyebrow">{locale === "ko" ? "3박 4일 예상" : "4-day estimate"}</p>
              <p className="mt-2 text-[28px] font-extrabold leading-none tracking-[-0.03em] text-ink">{formatKrwShort(budget.perPerson, locale)}</p>
              <p className="mt-1 text-[12px] text-muted">{locale === "ko" ? "1인 기준 · 균형 스타일 예상치" : "per person · balanced style estimate"}</p>
              <Link href={`/${locale}/jp/budget/`} className="btn btn-ink mt-3 w-full !text-[13.5px]">
                {locale === "ko" ? "예산 계산기 열기" : "Open the budget calculator"}
              </Link>
            </div>

            <div className="mt-4 panel p-4">
              <p className="eyebrow">ENTRY</p>
              <h3 className="mt-1.5 text-[18px] font-extrabold text-ink">{dict.country.entry}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed">{country.entry[locale]}</p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{dict.country.entryNote}</p>
              <Link href={`/${locale}/jp/check/`} className="mt-3 inline-block text-[13px] font-extrabold text-gold hover:underline">
                {locale === "ko" ? "입국·준비물 자가진단 →" : "Open the entry self-check →"}
              </Link>
            </div>

            <div className="mt-4">
              <p className="eyebrow">CHECKLIST</p>
              <h3 className="mt-1.5 text-[18px] font-extrabold text-ink">{dict.country.checklistTitle}</h3>
              <ul className="mt-2 grid gap-x-4 sm:grid-cols-2">
                {checklist.map((item) => (
                  <li key={item.id} className="border-t border-line py-2 text-[13px] leading-snug">
                    <span className="mr-2 text-gold">·</span>
                    {item.label[locale]}
                  </li>
                ))}
              </ul>
              <Link href={`/${locale}/jp/checklist/`} className="mt-2 inline-block text-[13px] font-extrabold text-gold hover:underline">
                {locale === "ko" ? "맞춤 체크리스트 만들기 →" : "Build a personal checklist →"}
              </Link>
            </div>
          </aside>
        </section>

        {/* 축제 */}
        {festivals.length > 0 && (
          <section className="mt-12">
            <p className="eyebrow">FESTIVALS</p>
            <h2 className="display mt-2 text-[24px]">{locale === "ko" ? "일본 축제·행사" : "Festivals in Japan"}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {festivals.map((festival) => (
                <li key={festival.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <span className="text-[14px] font-bold">{festival.name[locale]}</span>
                  <span className="text-[12px] text-muted">
                    {festival.period[locale]} · {festival.place[locale]}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11.5px] text-muted">{dict.events.note}</p>
          </section>
        )}

        {/* FAQ */}
        <section className="mt-12">
          <p className="eyebrow">FAQ</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "자주 묻는 질문" : "Frequently asked questions"}
          </h2>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {jpGuideFaq.map((entry) => (
              <div key={entry.q.ko} className="py-4">
                <dt className="text-[15.5px] font-extrabold leading-snug text-ink">Q. {entry.q[locale]}</dt>
                <dd className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{entry.a[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <SourceNote
          locale={locale}
          items={jp.attribution}
          generatedAt={jp.generatedAt}
          note={{
            ko: `위 공식 오픈데이터에서 키 없이 수집한 값 그대로입니다. 수집 시각 ${jpDateLabel(jp.generatedAt, locale)} · 실패한 출처 ${jp.failures.length}건. 규정·요금·운영시간은 출발 전 공식 안내로 확인하세요.`,
            en: `Exactly what the official open data above returned, collected key-free on ${jpDateLabel(jp.generatedAt, locale)} · failed sources: ${jp.failures.length}. Confirm rules, fares and hours with official sources before you go.`,
          }}
        />
      </div>
    </PageShell>
  );
}
