import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { CopyButton } from "@/components/copy-button";
import { countries, getCountry, isCountryCode } from "@/data/countries";
import { dealsForCountry, dealCopyText } from "@/data/deals";
import { festivalsForCountry } from "@/data/festivals";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { site } from "@/config/site";
import { formatKrw, formatKrwShort, monthLabel } from "@/lib/format";
import { dealUrl } from "@/lib/affiliate";
import { buildChecklist, buildItinerary, planBudget } from "@/lib/trip-engine";
import { LINE_COLORS } from "@/lib/colors";

export const dynamicParams = false;

/**
 * 일본(jp)은 `/{lang}/jp/` 전용 허브(오픈데이터 레이더 + 5종 도구)가 따로 있어
 * 이 동적 라우트에서는 제외한다(같은 정적 경로가 두 번 생성되지 않도록).
 */
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    countries.filter((country) => country.code !== "jp").map((country) => ({ lang, country: country.code })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; country: string }>;
}): Promise<Metadata> {
  const { lang, country: code } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const country = getCountry(code);
  if (!country) return {};
  const title = locale === "ko" ? `${country.name.ko} 여행 가이드 — 예산·일정·입국 안내` : `${country.name.en} travel guide — cost, plan, entry`;
  // 2026-12-24 CTR 개선: 맨몸 소개문 대신 실제 예산 숫자와 추천 시기를 스니펫에 넣는다(160자 안에).
  const metaBudget = planBudget({ origin: "kr", dest: country.code, days: 4, party: 1, style: "balanced", themes: [] });
  const metaMonths = country.bestMonths.map((m) => monthLabel(m, locale)).join(" · ");
  const metaNumbers =
    locale === "ko"
      ? `4일 1인 약 ${formatKrw(metaBudget.perPerson, "ko")}; 추천 시기 ${metaMonths}.`
      : `4 days ≈ ${formatKrw(metaBudget.perPerson, locale)} per person; best ${metaMonths}.`;
  const introSentences = country.intro[locale].split(/(?<=[.!?。])\s+/);
  while (introSentences.length > 1 && `${introSentences.join(" ")} ${metaNumbers}`.length > 160) introSentences.pop();
  const metaDescriptionRaw = `${introSentences.join(" ")} ${metaNumbers}`;
  const metaDescription =
    metaDescriptionRaw.length > 165 ? `${metaDescriptionRaw.slice(0, 160).trimEnd()}…` : metaDescriptionRaw;
  return {
    title,
    description: metaDescription,
    alternates: {
      canonical: `/${locale}/${country.code}/`,
      languages: Object.fromEntries(locales.map((code2) => [code2, `/${code2}/${country.code}/`])),
    },
    openGraph: {
      type: "article",
      title,
      description: metaDescription,
      url: `${site.url}/${locale}/${country.code}/`,
      siteName: site.name,
      images: [{ url: country.photos[0], width: 1400, height: 900, alt: country.name[locale] }],
    },
    twitter: { card: "summary_large_image", title, description: metaDescription, images: [country.photos[0]] },
  };
}

export default async function CountryPage({ params }: { params: Promise<{ lang: string; country: string }> }) {
  const { lang, country: code } = await params;
  if (!isLocale(lang) || !isCountryCode(code) || code === "jp") notFound();
  const locale = lang as Locale;
  const dict = getDict(locale);
  const country = getCountry(code);
  if (!country) notFound();

  const budget = planBudget({ origin: "kr", dest: country.code, days: 4, party: 1, style: "balanced", themes: [] });
  const itinerary = buildItinerary(country, 4, []);
  const checklist = buildChecklist(country);
  const countryDeals = dealsForCountry(country.code, 6, country.deals);
  const countryFestivals = festivalsForCountry(country.code);
  const others = countries.filter((c) => c.code !== country.code).slice(0, 4);

  const monthLabelList = country.bestMonths.map((m) => monthLabel(m, locale)).join(" · ");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: dict.nav.home, item: `${site.url}/${locale}/` },
        { "@type": "ListItem", position: 2, name: dict.nav.guides, item: `${site.url}/${locale}/guides/` },
        { "@type": "ListItem", position: 3, name: country.name[locale], item: `${site.url}/${locale}/${country.code}/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: country.name[locale],
      description: country.intro[locale],
      touristType: country.strengths,
      address: { "@type": "PostalAddress", addressCountry: country.iso },
    },
  ];

  const facts = [
    { label: dict.country.capital, value: country.capital[locale] },
    { label: dict.country.currency, value: `${country.currency.code} ${country.currency.symbol}` },
    { label: dict.country.language, value: country.languages[locale] },
    { label: dict.country.timezone, value: country.timezone[locale] },
    { label: dict.country.plug, value: `${country.plug.shape} · ${country.plug.volt}` },
    {
      label: dict.country.drive,
      value: country.drive === "left" ? (locale === "ko" ? "좌측 통행" : "Drive on the left") : locale === "ko" ? "우측 통행" : "Drive on the right",
    },
  ];

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 나라 히어로 */}
      <section className="relative isolate flex min-h-[360px] items-end overflow-hidden md:min-h-[440px]">
        <Image src={country.photos[0]} alt={country.name[locale]} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/92 via-black/60 to-black/35" />
        <div className="shell pb-8">
          <nav aria-label="breadcrumb" className="text-[11.5px] font-semibold text-white/70">
            <Link href={`/${locale}/`} className="hover:text-white">
              {dict.nav.home}
            </Link>
            <span className="mx-1.5">/</span>
            <Link href={`/${locale}/guides/`} className="hover:text-white">
              {dict.nav.guides}
            </Link>
          </nav>
          <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#f0cf94]">
            {country.nameLocal} · {country.iso}
          </p>
          <h1 className="display mt-2 text-[38px] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.45)] md:text-[56px]">{country.name[locale]}</h1>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-white/85">{country.tagline[locale]}</p>
        </div>
      </section>

      {/* 한눈에 */}
      <section className="border-b border-line bg-surface-2/50">
        <div className="shell grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-3 lg:grid-cols-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold">{fact.label}</p>
              <p className="mt-1 text-[13px] font-semibold leading-snug">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="shell grid gap-10 py-10 md:grid-cols-[1fr_320px] md:gap-14 md:py-14">
        <div className="min-w-0">
          <p className="text-[15px] leading-[1.85]">{country.intro[locale]}</p>

          {/* 먼저 볼 곳 */}
          <section className="mt-10">
            <p className="eyebrow">WHERE TO START</p>
            <h2 className="display mt-2 text-[26px]">
              {locale === "ko" ? `${country.name.ko}에서 먼저 볼 곳` : `${country.name.en}: see first`}
            </h2>
            <p className="mt-2 text-[13px] text-muted">{dict.country.highlightsSub}</p>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {country.highlights.map((spot) => (
                <li key={spot.name.ko} className="grid gap-1 py-4 sm:grid-cols-[1fr_1.3fr] sm:gap-6">
                  <div>
                    <p className="text-[15px] font-extrabold">{spot.name[locale]}</p>
                    <p className="mt-0.5 text-[12px] text-muted">{spot.area[locale]}</p>
                  </div>
                  <p className="text-[13px] leading-relaxed text-muted">{spot.why[locale]}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* 추천 일정 */}
          <section className="mt-12">
            <p className="eyebrow">{locale === "ko" ? "3박 4일 초안" : "A 4-day draft"}</p>
            <h2 className="display mt-2 text-[26px]">{dict.country.planTitle.replace("{country}", country.name[locale])}</h2>
            <p className="mt-2 text-[13px] text-muted">{dict.itinerary.subtitle}</p>
            <ol className="mt-5">
              {itinerary.map((day) => (
                <li key={day.day} className="border-t border-line py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold">
                      {dict.itinerary.day.replace("{n}", String(day.day))}
                    </span>
                    <h3 className="text-[15.5px] font-extrabold">{day.title[locale]}</h3>
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {day.items.map((item, i) => (
                      <li key={i} className="grid grid-cols-[44px_1fr] gap-2">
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
            <Link href={`/${locale}/#plan`} className="btn btn-gold mt-5">
              {dict.country.calculatorCta} →
            </Link>
          </section>

          {/* 사진 */}
          <section className="mt-12">
            <p className="eyebrow">PHOTOS</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {country.photos.map((photo, i) => (
                <div key={photo} className="photo aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt={`${country.name[locale]} ${i + 1}`} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-muted">
              {dict.country.photoCredit}: Wikimedia Commons (CC0 · Public domain)
            </p>
          </section>

          {/* 축제 */}
          {countryFestivals.length > 0 && (
            <section className="mt-12">
              <p className="eyebrow">FESTIVALS</p>
              <h2 className="display mt-2 text-[24px]">
                {locale === "ko" ? `${country.name.ko} 축제·행사` : `Festivals in ${country.name.en}`}
              </h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {countryFestivals.map((festival) => (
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

          {/* 입국 안내 */}
          <section className="mt-12">
            <p className="eyebrow">ENTRY</p>
            <h2 className="display mt-2 text-[24px]">{dict.country.entry}</h2>
            <p className="mt-3 text-[13.5px] leading-relaxed">{country.entry[locale]}</p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{dict.country.entryNote}</p>
          </section>

          {/* 체크리스트 */}
          <section className="mt-12">
            <p className="eyebrow">CHECKLIST</p>
            <h2 className="display mt-2 text-[24px]">{dict.country.checklistTitle}</h2>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {checklist.map((item) => (
                <li key={item.id} className="border-t border-line py-2.5 text-[13px] leading-snug">
                  <span className="mr-2 text-gold">·</span>
                  {item.label[locale]}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11.5px] text-muted">{dict.checklist.subtitle}</p>
          </section>
        </div>

        {/* 사이드: 예산 + 제휴 */}
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="panel p-4">
            <p className="eyebrow">{dict.country.budgetTitle}</p>
            <p className="display mt-2 text-[26px]">{formatKrwShort(budget.perPerson, locale)}</p>
            <p className="mt-1 text-[11.5px] text-muted">{dict.country.budgetSub}</p>
            <ul className="mt-3 divide-y divide-line border-t border-line">
              {budget.lines.map((line) => (
                <li key={line.key} className="flex items-center gap-2 py-1.5 text-[12.5px]">
                  <span className="h-2 w-2 shrink-0" style={{ background: LINE_COLORS[line.key] }} aria-hidden="true" />
                  <span className="flex-1 font-semibold">{dict.planner.lines[line.key]}</span>
                  <span className="tabular-nums text-muted">{formatKrw(line.amount, locale)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-[12.5px] font-bold">
              <span>{dict.planner.total}</span>
              <span>{formatKrw(budget.perPerson, locale)}</span>
            </div>
            <Link href={`/${locale}/#plan`} className="btn btn-ink mt-3 w-full !text-[13px]">
              {dict.country.calculatorCta}
            </Link>
          </div>

          <div className="mt-4">
            <p className="eyebrow">{dict.deals.step}</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {countryDeals.map((deal) => (
                <li key={deal.id} className="py-3">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold">
                    {dict.deals.categories[deal.category]} · {deal.partner[locale]}
                  </p>
                  <p className="mt-1 text-[13px] font-bold leading-snug">{deal.title[locale]}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <a
                      href={dealUrl(deal)}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="text-[12px] font-bold text-sea hover:underline"
                    >
                      {dict.deals.open} →
                    </a>
                    <CopyButton text={dealCopyText(deal, locale)} label={dict.deals.copy} copiedLabel={dict.deals.copied} compact />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">{site.affiliateNote[locale]}</p>
          </div>

          <div className="mt-6 border-t border-line pt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">{dict.guides.bestSeason}</p>
            <p className="mt-1 text-[13px] font-semibold">{monthLabelList}</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{country.bestNote[locale]}</p>
          </div>
        </aside>
      </div>

      {/* 다른 나라 */}
      <section className="border-t border-line bg-surface-2/40">
        <div className="shell py-10">
          <div className="flex items-end justify-between">
            <h2 className="display text-[22px]">{dict.country.otherCountries}</h2>
            <Link href={`/${locale}/guides/`} className="text-[12.5px] font-bold text-gold hover:underline">
              {dict.country.back} →
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {others.map((other) => (
              <li key={other.code}>
                <Link href={`/${locale}/${other.code}/`} className="group block">
                  <div className="photo photo-zoom aspect-[4/3]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={other.photos[0]} alt={other.name[locale]} loading="lazy" decoding="async" />
                  </div>
                  <p className="mt-2 text-[13.5px] font-bold group-hover:text-gold">
                    {other.flag} {other.name[locale]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
