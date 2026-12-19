import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SourceNote } from "@/components/source-note";
import { JpEmergencyCard } from "@/components/jp-emergency-card";
import { JpFieldAssist } from "@/components/jp-field-assist";
import { JpToolHeader, JpToolNav, jpAlternates, jpCanonical } from "../shared";
import { site } from "@/config/site";
import { getCountry } from "@/data/countries";
import { jpGuideFaq, jpOfficialLinks } from "@/data/japan";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { formatKrwShort, monthLabel } from "@/lib/format";
import { planBudget } from "@/lib/trip-engine";
import {
  jp,
  jpDateLabel,
  jpPickPoints,
  jpPointMapUrl,
  jpTimeLabel,
  jpWeatherOf,
  jpWeatherToday,
  JP_REGIONS,
} from "@/lib/japan";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const title =
    locale === "ko" ? "일본 현지 가이드 — 도쿄·교토·오사카 + 긴급 번호" : "Japan local guide — Tokyo, Kyoto, Osaka + emergency numbers";
  const description =
    locale === "ko"
      ? "일본 현지 가이드: 도쿄·교토·오사카 공식 데이터 카드(도쿄도 오픈 API·Wikidata), 국토지리원 표고, 기상청 예보, 이동·계절·매너 안내, 긴급 번호(110·119·118·영사콜센터)와 돌피니 현장 비서·모모씨 일정표 연결."
      : "Japan local guide: official data cards for Tokyo, Kyoto and Osaka, GSI elevations, JMA weather, emergency numbers and a Momosee plan.";
  return {
    title,
    description,
    alternates: jpAlternates(locale, "guide"),
    openGraph: {
      title,
      description,
      url: `${site.url}${jpCanonical(locale, "guide")}`,
      siteName: site.name,
      images: [{ url: "/blog-images/jp-1.jpg", width: 1400, height: 900, alt: locale === "ko" ? "일본 현지 가이드" : "Japan local guide" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/blog-images/jp-1.jpg"] },
  };
}

export default async function JpGuidePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDict(locale);
  const country = getCountry("jp")!;
  const points = jpPickPoints(jp.points, 24);
  const budget = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "balanced", themes: [] });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP", item: `${site.url}/${locale}/` },
        { "@type": "ListItem", position: 2, name: locale === "ko" ? "일본" : "Japan", item: `${site.url}/${locale}/jp/` },
        { "@type": "ListItem", position: 3, name: locale === "ko" ? "현지 가이드" : "Local guide", item: `${site.url}/${locale}/jp/guide/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: locale === "ko" ? "일본 현지 가이드 — 도쿄·교토·오사카" : "Japan local guide — Tokyo, Kyoto, Osaka",
      inLanguage: locale,
      dateModified: jp.generatedAt,
      author: { "@type": "Organization", name: site.business.company, url: site.url },
      publisher: { "@type": "Organization", name: site.business.company, url: site.url },
      mainEntityOfPage: `${site.url}/${locale}/jp/guide/`,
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

  const anchors = [
    { id: "emergency", label: locale === "ko" ? "긴급 번호" : "Emergency" },
    { id: "basics", label: locale === "ko" ? "이동·계절·매너" : "Transport, seasons, etiquette" },
    { id: "tokyo-points", label: locale === "ko" ? "도쿄 관광 포인트" : "Tokyo points" },
    { id: "mountains", label: locale === "ko" ? "표고 실측" : "Elevations" },
    { id: "weather", label: locale === "ko" ? "기상청 예보" : "JMA forecast" },
    { id: "wikidata", label: locale === "ko" ? "위키데이터" : "Wikidata" },
    { id: "datasets", label: locale === "ko" ? "공식 데이터셋" : "Datasets" },
    { id: "official", label: locale === "ko" ? "공식 링크" : "Official links" },
    { id: "faq", label: locale === "ko" ? "FAQ" : "FAQ" },
  ];

  const basics = [
    {
      id: "move",
      title: locale === "ko" ? "이동" : "Getting around",
      items:
        locale === "ko"
          ? [
              "도쿄↔교토·오사카는 신칸센으로 2시간 남짓. 성수기에는 지정석을 미리 예약하세요.",
              "도시 안에서는 교통 IC 카드(Suica·ICOCA 등) 하나로 지하철·버스는 물론 편의점 결제까지 됩니다.",
              "공항에서 도심까지: 도쿄는 하네다·나리타, 오사카·교토는 간사이 공항에서 철도나 리무진버스를 이용합니다.",
              "큰 짐은 숙소 간 택배 배송을 쓰면 이동이 가볍습니다.",
            ]
          : [
              "Tokyo ↔ Kyoto/Osaka is a little over two hours by shinkansen. Book reserved seats early in peak season.",
              "One transit IC card (Suica, ICOCA, etc.) covers subways and buses in the city — and often convenience-store payments.",
              "Airport to city: Haneda or Narita for Tokyo; Kansai Airport for Osaka and Kyoto, by rail or limousine bus.",
              "For heavy luggage, send bags between stays by courier and travel light.",
            ],
    },
    {
      id: "season",
      title: locale === "ko" ? "계절" : "Seasons",
      items:
        locale === "ko"
          ? [
              `가기 좋은 달: ${country.bestMonths.map((m) => monthLabel(m, "ko")).join(" · ")}`,
              "봄(3~5월): 벚꽃 성수기 — 숙소와 신칸센 좌석이 가장 빨리 답니다.",
              "여름(6~8월): 장마와 태풍 — 일정에 여유를 두고 우산·방수 가방을 챙기세요.",
              "가을(10~11월): 단풍 성수기 — 아침 일찍 이동하면 한적합니다.",
              "겨울(12~2월): 눈과 온천의 계절 — 방한 준비와 미끄럼 주의.",
            ]
          : [
              `Best months: ${country.bestMonths.map((m) => monthLabel(m, "en")).join(", ")}`,
              "Spring (Mar–May): cherry blossom peak — stays and shinkansen seats sell out first.",
              "Summer (Jun–Aug): rainy season and typhoons — keep plans flexible, pack an umbrella and dry bag.",
              "Autumn (Oct–Nov): maple peak — morning moves are quieter.",
              "Winter (Dec–Feb): snow and onsen — dress warm and watch for ice.",
            ],
    },
    {
      id: "manners",
      title: locale === "ko" ? "매너·팁" : "Etiquette & tips",
      items:
        locale === "ko"
          ? [
              "작은 식당·노점은 현금만 받는 곳이 있어 소액 엔화를 챙기세요.",
              "거리의 쓰레기통이 적어 작은 봉투를 들고 다니면 편합니다.",
              "전철·버스 안에서는 통화를 짧게, 큰 소리는 삼갑니다.",
              "사진 촬영 금지 표지(사찰·상점)를 따릅니다.",
              "온천은 들어가기 전 몸을 씻고, 수건은 물에 담그지 않습니다.",
              "줄 서기와 에스컬레이터 한쪽 비우기 등 현지 안내를 따릅니다.",
            ]
          : [
              "Some small restaurants and stalls take cash only — carry some yen.",
              "Street bins are rare; a small bag for rubbish helps.",
              "Keep calls short and voices low on trains and buses.",
              "Follow no-photography signs at temples and shops.",
              "At an onsen, wash first and keep your towel out of the water.",
              "Follow local cues: queue up, and keep one side of escalators clear.",
            ],
    },
  ];

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-8 md:py-12">
        <JpToolHeader
          locale={locale}
          tool="guide"
          title={locale === "ko" ? "일본 현지 가이드 — 도쿄·교토·오사카" : "Japan local guide — Tokyo, Kyoto, Osaka"}
          intro={
            locale === "ko"
              ? "공식 오픈데이터로 만든 관광 카드, 이동·계절·매너 안내, 긴급 번호를 한 페이지에 모았습니다. 아래 버튼으로 돌피니 현장 비서와 모모씨 일정표로 바로 이어집니다."
              : "Official data cards, transport, seasons and etiquette, and emergency numbers on one page — with buttons to the Dolpini field assistant and a Momosee itinerary."
          }
        />

        <JpEmergencyCard locale={locale} />
        <JpFieldAssist locale={locale} />

        <nav aria-label={locale === "ko" ? "이 페이지의 목차" : "On this page"} className="mt-6 flex flex-wrap gap-2">
          {anchors.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface px-3.5 text-[13px] font-bold text-ink transition hover:border-gold hover:text-gold"
            >
              {a.label}
            </a>
          ))}
        </nav>

        {/* 이동·계절·매너 */}
        <section id="basics" className="mt-10 scroll-mt-20">
          <p className="eyebrow">BASICS</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "이동 · 계절 · 매너" : "Transport, seasons, etiquette"}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {basics.map((block) => (
              <div key={block.id} className="border-t border-line pt-3">
                <h3 className="text-[17px] font-extrabold text-ink">{block.title}</h3>
                <ul className="mt-2 space-y-2">
                  {block.items.map((item, i) => (
                    <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-ink/90">
                      <span className="mt-[3px] text-gold" aria-hidden="true">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-muted">{country.bestNote[locale]}</p>
        </section>

        {/* 도쿄 관광 포인트 */}
        <section id="tokyo-points" className="mt-12 scroll-mt-20">
          <p className="eyebrow">TOKYO OPEN API · {jp.stats.tokyoPoints} POINTS</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "도쿄도 오픈 API 관광 포인트 24곳" : "24 tourism points from the Tokyo Open API"}
          </h2>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            {locale === "ko"
              ? `도쿄도 오픈 API로 받은 ${jp.stats.tokyoPoints}건(자치구 ${Object.keys(jp.perDataset).length}곳) 중 자치구별로 골고루 24곳을 골랐습니다. 설명은 원문(일본어)이며, 자세한 운영시간은 각 데이터 원문에서 확인하세요.`
              : `24 of ${jp.stats.tokyoPoints} points across ${Object.keys(jp.perDataset).length} wards, picked evenly. Descriptions are the original Japanese text; check opening hours in the source dataset.`}
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {points.map((point) => (
              <li key={point.id} className="panel flex h-full min-w-0 flex-col p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-gold">
                  {point.ward} {point.category ? `· ${point.category}` : ""}
                </p>
                <h3 className="mt-1 text-[17px] font-extrabold leading-snug text-ink">{point.name}</h3>
                {point.nameEn && <p className="text-[12px] text-muted">{point.nameEn}</p>}
                {point.address && <p className="mt-1 text-[12px] text-muted">{point.address}</p>}
                {point.desc && <p className="mt-1.5 line-clamp-4 flex-1 text-[12.5px] leading-relaxed text-muted">{point.desc}</p>}
                <p className="mt-3 flex flex-wrap items-center gap-3 text-[12px] font-bold">
                  <a href={jpPointMapUrl(point)} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                    {locale === "ko" ? "지도" : "Map"} ↗
                  </a>
                  {point.url && (
                    <a href={point.url} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                      {locale === "ko" ? "원문" : "Source"} ↗
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 표고 */}
        <section id="mountains" className="mt-12 scroll-mt-20">
          <p className="eyebrow">GSI ELEVATION</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "국토지리원 표고 API — 일본의 산 12곳" : "GSI elevation API — 12 mountains of Japan"}
          </h2>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            {locale === "ko"
              ? "위키데이터 좌표 지점에 대해 국토지리원 표고 API가 돌려준 해발값(미터)입니다. 좌표 위치에 따라 공식 정상 높이와 조금 다를 수 있습니다."
              : "Elevation returned by the GSI API at each Wikidata coordinate. Depending on the exact point it can differ slightly from official summit heights."}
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

        {/* 날씨 */}
        <section id="weather" className="mt-12 scroll-mt-20">
          <p className="eyebrow">JMA FORECAST</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "기상청 예보 — 도쿄·오사카·교토" : "JMA forecast — Tokyo, Osaka, Kyoto"}
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {["tokyo", "osaka", "kyoto"].map((cityId) => {
              const w = jpWeatherOf(cityId);
              if (!w) return null;
              const sum = jpWeatherToday(w);
              return (
                <article key={cityId} className="panel p-4">
                  <p className="text-[16px] font-extrabold text-ink">
                    {locale === "ko" ? w.ko : w.en} <span className="ml-1 text-[12px] font-normal text-muted">{w.area}</span>
                  </p>
                  {sum && (
                    <>
                      <p className="mt-2 text-[15px] font-extrabold text-ink">
                        {locale === "ko" ? sum.today.weatherKo : sum.today.weatherEn}{" "}
                        <span className="text-[13px] font-semibold text-muted">
                          {sum.today.max}° / {sum.today.min}°
                        </span>
                      </p>
                      <p className="mt-1 text-[13px] text-muted">
                        {locale === "ko" ? "내일" : "Tomorrow"}: {locale === "ko" ? sum.tomorrow.weatherKo || "—" : sum.tomorrow.weatherEn || "—"}{" "}
                        {sum.tomorrow.max}° / {sum.tomorrow.min}°
                      </p>
                      <p className="mt-1 text-[12px] text-muted">
                        {locale === "ko" ? "강수확률 최대" : "Max rain chance"} {sum.popToday || "—"}% / {sum.popTomorrow || "—"}%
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

        {/* 위키데이터 */}
        <section id="wikidata" className="mt-12 scroll-mt-20">
          <p className="eyebrow">WIKIDATA · CC0</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "위키데이터 관광 항목 — 도쿄·오사카·교토" : "Wikidata attractions — Tokyo, Osaka, Kyoto"}
          </h2>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            {locale === "ko"
              ? `도심 반경 안에서 사찰·신사·성·박물관·산 등으로 분류된 항목을 WDQS에서 받았습니다(수집 ${jp.stats.wikidata}건). 이름을 누르면 위키데이터 문서로, 지도를 누르면 지도로 이어집니다.`
              : `Items typed as temples, shrines, castles, museums, mountains and more within each city radius, from WDQS (${jp.stats.wikidata} collected). Tap a name for Wikidata, or map for directions.`}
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
                  {jp.wikidata[cityId].slice(0, 14).map((item) => (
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
              </div>
            ))}
          </div>
        </section>

        {/* 데이터셋 */}
        <section id="datasets" className="mt-12 scroll-mt-20">
          <p className="eyebrow">OPEN DATA CATALOGS</p>
          <h2 className="display mt-2 text-[26px] md:text-[30px]">
            {locale === "ko" ? "공식 데이터셋 — 도쿄도·e-Gov" : "Official datasets — Tokyo catalog & e-Gov"}
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="text-[16px] font-extrabold text-ink">
                {locale === "ko" ? "도쿄도 오픈데이터 카탈로그" : "Tokyo Open Data Catalog"}
                <span className="ml-2 text-[12px] font-normal text-muted">
                  {locale === "ko" ? `전체 ${jp.stats.tokyoDatasetsTotal.toLocaleString("ko-KR")}건` : `${jp.stats.tokyoDatasetsTotal.toLocaleString("en-US")} datasets`}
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
                  {locale === "ko" ? `전체 ${jp.stats.egovDatasetsTotal.toLocaleString("ko-KR")}건` : `${jp.stats.egovDatasetsTotal.toLocaleString("en-US")} datasets`}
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

        {/* 도도부현 */}
        <section className="mt-12">
          <p className="eyebrow">47 PREFECTURES</p>
          <h2 className="display mt-2 text-[24px] md:text-[28px]">
            {locale === "ko" ? "47개 도도부현 (HeartRails Geo API)" : "47 prefectures (HeartRails Geo API)"}
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {JP_REGIONS.map((region) => {
              const list = jp.prefectures.filter((p) => p.region === region.id);
              if (!list.length) return null;
              return (
                <div key={region.id} className="border-t border-line pt-2.5">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-gold">
                    {region[locale]} <span className="text-muted">({list.length})</span>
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

        {/* 공식 링크 */}
        <section id="official" className="mt-12 scroll-mt-20">
          <p className="eyebrow">OFFICIAL LINKS</p>
          <h2 className="display mt-2 text-[24px] md:text-[28px]">
            {locale === "ko" ? "공식 확인 링크" : "Official links"}
          </h2>
          <ul className="mt-3 grid gap-x-5 gap-y-0 sm:grid-cols-2">
            {jpOfficialLinks.map((link) => (
              <li key={link.id} className="border-t border-line py-2">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] font-semibold text-ink underline decoration-line underline-offset-2 hover:text-gold"
                >
                  {link.label[locale]} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-12 scroll-mt-20">
          <p className="eyebrow">FAQ</p>
          <h2 className="display mt-2 text-[24px] md:text-[28px]">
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

        {/* 다음 도구 */}
        <section className="mt-10 rounded-[8px] border border-line bg-surface p-4 md:p-5">
          <p className="eyebrow">{locale === "ko" ? "예산 감 잡기" : "BUDGET CHECK"}</p>
          <p className="mt-2 text-[17px] font-extrabold text-ink">
            {locale === "ko"
              ? `일본 3박 4일 · 1인 · 균형 스타일 예상 ${formatKrwShort(budget.perPerson, locale)}`
              : `4-day Japan trip · 1 person · balanced: about ${formatKrwShort(budget.perPerson, locale)}`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${locale}/jp/budget/`} className="btn btn-gold !min-h-11 !text-[14px]">
              {locale === "ko" ? "예산 계산기" : "Budget calculator"}
            </Link>
            <Link href={`/${locale}/jp/compare/`} className="btn btn-line !min-h-11 !text-[14px]">
              {locale === "ko" ? "도시 비교기" : "City comparer"}
            </Link>
            <Link href={`/${locale}/jp/checklist/`} className="btn btn-line !min-h-11 !text-[14px]">
              {locale === "ko" ? "체크리스트" : "Checklist"}
            </Link>
          </div>
        </section>

        <JpToolNav locale={locale} current="guide" />

        <SourceNote
          locale={locale}
          items={jp.attribution}
          generatedAt={jp.generatedAt}
          note={{
            ko: `수집 시각 ${jpDateLabel(jp.generatedAt, locale)} · 위 공식 오픈데이터에서 키 없이 수집한 값 그대로입니다. 운영시간·요금·규정은 출발 전 공식 안내로 확인하세요.`,
            en: `Collected ${jpDateLabel(jp.generatedAt, locale)} — exactly what the official open data returned, key-free. Confirm hours, fares and rules with official sources before you go.`,
          }}
        />
      </div>
    </PageShell>
  );
}
