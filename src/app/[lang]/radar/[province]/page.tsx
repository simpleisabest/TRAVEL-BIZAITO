import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import {
  CategoryChips,
  ItemList,
  RadarBreadcrumb,
  RadarFooterNote,
  StatCell,
} from "@/components/radar-view";
import { site } from "@/config/site";
import { campsites, trails } from "@/data/camping";
import { festivals } from "@/data/festivals";
import { getDict, isLocale, locales } from "@/i18n";
import { siteOgImage } from "@/lib/og-image";
import {
  categoriesWithData,
  formatDate,
  itemsOf,
  provinceByCode,
  provinces,
  radar,
  sortItems,
} from "@/lib/radar";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales
    .filter((lang) => lang === "ko")
    .flatMap((lang) => provinces.map((province) => ({ lang, province: province.code })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; province: string }>;
}): Promise<Metadata> {
  const { lang, province: provinceCode } = await params;
  const province = provinceByCode.get(provinceCode);
  if (!isLocale(lang) || lang !== "ko" || !province) return {};
  const total = radar.stats.byProvince[province.code] ?? 0;
  const chips = categoriesWithData(province.code)
    .slice(0, 4)
    .map((chip) => `${chip.ko} ${chip.count}`);
  const ogTitle = `${province.ko} 여행 데이터 | 비자이토 트립`;
  const ogDescription = `${chips.join(" · ")} — ${total.toLocaleString("ko-KR")}건`;
  return {
    title: `${province.ko} 축제·산·사찰·해수욕장 ${total.toLocaleString("ko-KR")}곳`,
    description: `${province.ko} 여행 데이터 ${total.toLocaleString("ko-KR")}건을 한 화면에. ${chips.join(" · ")} 목록과 지도 링크를 ${formatDate(radar.generatedAt)} 수집 기준으로 정리했습니다.`,
    alternates: { canonical: `/ko/radar/${province.code}/` },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${site.url}/ko/radar/${province.code}/`,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [siteOgImage.url],
    },
  };
}

export default async function ProvincePage({
  params,
}: {
  params: Promise<{ lang: string; province: string }>;
}) {
  const { lang, province: provinceCode } = await params;
  const province = provinceByCode.get(provinceCode);
  if (!isLocale(lang) || lang !== "ko" || !province) notFound();
  const dict = getDict(lang);

  const chips = categoriesWithData(province.code);
  const all = itemsOf(province.code);
  const sorted = sortItems(all);
  const mountains = sortItems(itemsOf(province.code, "mountain"));
  const highest = mountains[0];
  const festivalsHere = festivals.filter((festival) => festival.place.ko.startsWith(province.short));
  const campsHere = campsites.filter((campsite) => campsite.region.ko.startsWith(province.short));
  const trailsHere = trails.filter((trail) => trail.region.ko.startsWith(province.short));
  const neighbors = provinces.filter((entry) => entry.code !== province.code).slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${province.ko} 여행 데이터`,
    url: `${site.url}/ko/radar/${province.code}/`,
    dateModified: radar.generatedAt,
    about: province.intro,
    isPartOf: { "@type": "Dataset", name: "비자이토 트립 여행 데이터 레이더", url: `${site.url}/ko/radar/` },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "여행 데이터 레이더", item: `${site.url}/ko/radar/` },
      { "@type": "ListItem", position: 3, name: province.ko, item: `${site.url}/ko/radar/${province.code}/` },
    ],
  };

  return (
    <PageShell locale={lang} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="shell py-10 md:py-14">
        <RadarBreadcrumb
          trail={[
            { href: "/ko/", label: "비자이토 트립" },
            { href: "/ko/radar/", label: "여행 데이터 레이더" },
            { label: province.ko },
          ]}
        />

        <p className="eyebrow mt-6">REGION DB · {province.short}</p>
        <h1 className="display mt-2 max-w-[26ch] text-[31px] leading-[1.2] md:text-[44px]">
          {province.ko} 축제·산·사찰,
          <br />
          {all.length.toLocaleString("ko-KR")}곳을 한 번에
        </h1>
        <p className="mt-4 max-w-3xl text-[14.5px] leading-relaxed text-muted">{province.intro}</p>

        <div className="mt-7 grid grid-cols-2 gap-y-5 border-y border-line py-5 md:grid-cols-4">
          <StatCell value={all.length.toLocaleString("ko-KR")} label="지역·좌표 확인 항목" />
          <StatCell value={chips.length} label="데이터 있는 분류" />
          {highest && highest.elevation !== null && (
            <StatCell value={`${highest.name}`} label={`가장 높은 산 · 해발 ${highest.elevation.toLocaleString("ko-KR")}m`} />
          )}
          {festivalsHere.length > 0 && <StatCell value={festivalsHere.length} label="정리된 축제" />}
        </div>

        <div className="mt-7">
          <CategoryChips provinceCode={province.code} chips={chips} />
        </div>

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">먼저 볼 만한 곳</h2>
          <p className="mt-1.5 text-[13px] text-muted">문서·홈페이지가 함께 확인된 항목부터 순서대로 놓았습니다.</p>
          <ItemList itemsSignal={sorted.slice(0, 10)} />
        </section>

        {festivalsHere.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[19px] font-bold text-ink">{province.short} 축제 캘린더</h2>
            <p className="mt-1.5 text-[13px] text-muted">
              해마다 주최 측이 날짜를 새로 발표하므로 &lsquo;매년 몇 월&rsquo; 형태로 적습니다.
            </p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {festivalsHere.map((festival) => (
                <li key={festival.id} className="border border-line bg-surface p-4">
                  <p className="text-[11.5px] font-bold tracking-[0.12em] text-gold">
                    {festival.months.map((month) => `${month}월`).join("·")}
                  </p>
                  <h3 className="mt-1 text-[15px] font-bold text-ink">{festival.name.ko}</h3>
                  <p className="mt-1 text-[12px] text-muted">
                    {festival.place.ko} · {festival.period.ko}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{festival.note.ko}</p>
                  <a
                    href={festival.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[11.5px] font-semibold text-gold hover:underline"
                  >
                    주최 측 안내
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(campsHere.length > 0 || trailsHere.length > 0) && (
          <section className="mt-12">
            <h2 className="text-[19px] font-bold text-ink">{province.short} 캠핑장·등산로</h2>
            <ul className="mt-3">
              {[...campsHere, ...trailsHere].map((entry) => (
                <li key={entry.id} className="border-b border-line/70 py-2.5 last:border-b-0">
                  <p className="text-[14.5px] font-semibold text-ink">{entry.name.ko}</p>
                  <p className="mt-0.5 text-[12px] text-muted">
                    {entry.region.ko} · {"course" in entry ? entry.course.ko : entry.facilities.ko}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11.5px] text-muted">
              시설·운영 여부는 해마다 바뀌므로 고캠핑·국립공원공단에서 확인하세요.
            </p>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">분류별 전체 목록</h2>
          <div className="mt-5 space-y-9">
            {chips.map((chip) => {
              const list = sortItems(itemsOf(province.code, chip.code));
              return (
                <article key={chip.code}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-2">
                    <h3 className="text-[16px] font-bold text-ink">
                      {province.short} {chip.ko}
                      <span className="ml-2 text-[12px] font-normal text-muted">{chip.count}곳</span>
                    </h3>
                    <Link
                      href={`/ko/radar/${province.code}/${chip.code}/`}
                      className="text-[12px] font-bold text-gold hover:underline"
                    >
                      {chip.count}곳 전체 보기
                    </Link>
                  </div>
                  <ItemList itemsSignal={list.slice(0, 6)} />
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">옆 지역 데이터</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {neighbors.map((neighbor) => (
              <Link
                key={neighbor.code}
                href={`/ko/radar/${neighbor.code}/`}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] font-semibold text-ink transition hover:border-gold hover:text-gold"
              >
                {neighbor.ko} {(radar.stats.byProvince[neighbor.code] ?? 0).toLocaleString("ko-KR")}
              </Link>
            ))}
          </div>
        </section>

        <RadarFooterNote />
      </div>
    </PageShell>
  );
}
