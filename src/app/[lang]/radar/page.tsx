import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import {
  CategoryHero,
  ItemList,
  RadarBreadcrumb,
  RadarFooterNote,
  SourceCard,
  StatCell,
} from "@/components/radar-view";
import { site } from "@/config/site";
import { getDict, isLocale, locales } from "@/i18n";
import { siteOgImage } from "@/lib/og-image";
import {
  categoriesWithPlaced,
  formatDate,
  performanceItems,
  placeableCount,
  provinces,
  radar,
  sortItems,
  detailItems,
} from "@/lib/radar";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.filter((lang) => lang === "ko").map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ogTitle = "전국 여행 데이터 레이더 | 비자이토 트립";
  const ogDescription = `전국 ${radar.stats.total.toLocaleString("ko-KR")}건 · ${formatDate(radar.generatedAt)} 수집`;
  return {
    title: "전국 여행 데이터 레이더 — 축제·산·사찰·해수욕장 실측 목록",
    description: `매일 아침 자동 수집으로 갱신되는 전국 여행 데이터 ${radar.stats.total.toLocaleString("ko-KR")}건. 시도별 축제·산·사찰·해수욕장·박물관 목록과 갱신 현황을 그대로 공개합니다.`,
    alternates: { canonical: "/ko/radar/" },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${site.url}/ko/radar/`,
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

export default async function RadarHubPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang) || lang !== "ko") notFound();
  const dict = getDict(lang);

  const activeSources = radar.sources.filter((source) => source.status === "ok" || source.status === "partial");
  const recent = sortItems(detailItems).slice(0, 12);
  const topProvinces = [...provinces].sort(
    (a, b) => (radar.stats.byProvince[b.code] ?? 0) - (radar.stats.byProvince[a.code] ?? 0),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "비자이토 트립 전국 여행 데이터 레이더",
    description: `전국 축제·산·사찰·해수욕장·박물관 등 ${radar.stats.total}건. 매일 자동 수집.`,
    url: `${site.url}/ko/radar/`,
    dateModified: radar.generatedAt,
    spatialCoverage: "대한민국",
    isAccessibleForFree: true,
    creator: { "@type": "Organization", name: site.business.company, url: site.url },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "여행 데이터 레이더", item: `${site.url}/ko/radar/` },
    ],
  };

  return (
    <PageShell locale={lang} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="shell py-10 md:py-14">
        <RadarBreadcrumb trail={[{ href: "/ko/", label: "비자이토 트립" }, { label: "여행 데이터 레이더" }]} />

        <p className="eyebrow mt-6">TRAVEL DB RADAR</p>
        <h1 className="display mt-2 max-w-[24ch] text-[32px] leading-[1.18] md:text-[46px]">
          전국 여행 데이터,
          <br />
          매일 아침 새로 받습니다
        </h1>
        <p className="mt-4 max-w-3xl text-[14.5px] leading-relaxed text-muted">
          축제·산·사찰·해수욕장·박물관·호수·폭포를 공개 데이터에서 매일 자동으로 받아 정리합니다. 지금 화면의 숫자는{" "}
          <strong className="font-semibold text-ink">{formatDate(radar.generatedAt)}</strong> 수집 결과 그대로이고,
          없는 값은 비워 둡니다.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-y-5 border-y border-line py-5 md:grid-cols-4">
          <StatCell value={radar.stats.total.toLocaleString("ko-KR")} label="총 수집 항목" />
          <StatCell value={placeableCount().toLocaleString("ko-KR")} label="지역·좌표 확인" />
          <StatCell value={radar.stats.withCoords.toLocaleString("ko-KR")} label="좌표 있음" />
          <StatCell value={`${activeSources.length} / ${radar.sources.length}`} label="가동 중인 출처" />
        </div>

        <CategoryHero category="mountain" />

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">시도별로 보기</h2>
          <p className="mt-1.5 text-[13px] text-muted">
            지역을 고르면 그 지역의 축제·산·사찰·해수욕장 목록과 상세 페이지가 나옵니다.
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-0 md:grid-cols-3 lg:grid-cols-4">
            {topProvinces.map((province) => (
              <li key={province.code} className="border-b border-line/70">
                <Link
                  href={`/ko/radar/${province.code}/`}
                  className="flex items-baseline justify-between gap-2 py-2.5 hover:text-gold"
                >
                  <span className="text-[14px] font-semibold text-ink">{province.ko}</span>
                  <span className="text-[12px] tabular-nums text-muted">
                    {(radar.stats.byProvince[province.code] ?? 0).toLocaleString("ko-KR")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">테마로 보기</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {categoriesWithPlaced().map((category) => (
              <Link
                key={category.code}
                href={`/ko/theme/${category.code}/`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[13px] font-semibold text-ink transition hover:border-gold hover:text-gold"
              >
                {category.ko}
                <span className="text-[11.5px] font-normal text-muted">
                  {category.count.toLocaleString("ko-KR")}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {performanceItems.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[19px] font-bold text-ink">곧 열리는 공연</h2>
            <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-muted">
              공연예술통합전산망(KOPIS)에서 오늘부터 30일 안에 열리는 공연 {performanceItems.length.toLocaleString("ko-KR")}건을 받아 왔습니다.
              공연장 좌표는 제공되지 않아 지도 대신 공연장·기간·장르로 적고, 자세한 내용은 KOPIS 원문으로 연결합니다.
            </p>
            <ul className="mt-5 divide-y divide-line/70 border-y border-line">
              {performanceItems.slice(0, 15).map((item) => (
                <li key={item.id} className="flex flex-col gap-1 py-3 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <div className="min-w-0">
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-semibold text-ink hover:text-gold"
                    >
                      {item.name}
                    </a>
                    <p className="mt-0.5 truncate text-[12.5px] text-muted">
                      {[item.venue, item.genre].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <span className="shrink-0 text-[12px] tabular-nums text-muted">{item.period}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">수집 출처와 상태</h2>
          <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-muted">
            인증키 없이 쓸 수 있는 공개 데이터는 매일 돌고, 인증키가 필요한 공식 API는 키를 넣은 날부터 자동으로
            켜집니다. 지금 상태를 숨기지 않고 그대로 적습니다.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {radar.sources.map((source) => (
              <SourceCard key={source.id} source={source} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-[19px] font-bold text-ink">최근 올라온 곳</h2>
          <ItemList itemsSignal={recent} showProvince />
        </section>

        <RadarFooterNote />
      </div>
    </PageShell>
  );
}
