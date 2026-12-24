import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { CategoryHero, ItemList, RadarBreadcrumb, RadarFooterNote } from "@/components/radar-view";
import { site } from "@/config/site";
import { getDict, isLocale, locales } from "@/i18n";
import {
  categories,
  categoriesWithPlaced,
  categoryByCode,
  formatDate,
  itemsOfCategory,
  provinces,
  radar,
  sortItems,
} from "@/lib/radar";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales
    .filter((lang) => lang === "ko")
    .flatMap((lang) =>
      // 좌표가 있는 항목이 있는 분류만 연다. 0건 분류로 주소를 열면 404 껍데기 페이지가 배포된다.
      categoriesWithPlaced().map((category) => ({ lang, category: category.code })),
    );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}): Promise<Metadata> {
  const { lang, category: categoryCode } = await params;
  const category = categoryByCode.get(categoryCode as never);
  if (!isLocale(lang) || lang !== "ko" || !category) return {};
  const list = sortItems(itemsOfCategory(category.code));
  const provincesWithData = provinces.filter((province) =>
    list.some((item) => item.province === province.code),
  );
  // 2026-12-24 CTR 개선: 검색어(예: "폭포")에 맞는 앞머리 + 시도별 개수 숫자를 스니펫에 넣는다.
  const perProvinceTop = provincesWithData
    .map((province) => ({
      short: province.short,
      count: list.filter((item) => item.province === province.code).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const provinceLine = perProvinceTop.map((entry) => `${entry.short} ${entry.count}`).join(" · ");
  return {
    title: `전국 ${category.ko} ${list.length.toLocaleString("ko-KR")}곳 — ${perProvinceTop
      .slice(0, 3)
      .map((entry) => `${entry.short} ${entry.count}`)
      .join("·")} 시도별 목록`,
    description: `전국 ${category.ko} ${list.length.toLocaleString("ko-KR")}곳을 ${provincesWithData.length}개 시도로 정리했습니다. ${provinceLine}. 이름·좌표·지도 링크 포함 (${formatDate(radar.generatedAt)} 기준).`,
    alternates: { canonical: `/ko/theme/${category.code}/` },
    openGraph: {
      title: `전국 ${category.ko} ${list.length.toLocaleString("ko-KR")}곳 | 비자이토 트립`,
      description: `전국 ${category.ko} ${list.length.toLocaleString("ko-KR")}곳을 ${provincesWithData.length}개 시도로 정리했습니다. ${provinceLine}. 이름·좌표·지도 링크 포함 (${formatDate(radar.generatedAt)} 기준).`,
      url: `${site.url}/ko/theme/${category.code}/`,
      images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: `전국 ${category.ko} — 비자이토 트립` }],
    },
  };
}

export default async function ThemePage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category: categoryCode } = await params;
  const category = categoryByCode.get(categoryCode as never);
  if (!isLocale(lang) || lang !== "ko" || !category) notFound();
  const dict = getDict(lang);

  const list = sortItems(itemsOfCategory(category.code));
  if (list.length === 0) notFound();

  const perProvince = provinces
    .map((province) => ({
      province,
      count: list.filter((item) => item.province === province.code).length,
    }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `전국 ${category.ko}`,
    url: `${site.url}/ko/theme/${category.code}/`,
    dateModified: radar.generatedAt,
    isPartOf: { "@type": "Dataset", name: "비자이토 트립 여행 데이터 레이더", url: `${site.url}/ko/radar/` },
  };

  return (
    <PageShell locale={lang} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="shell py-10 md:py-14">
        <RadarBreadcrumb
          trail={[
            { href: "/ko/", label: "비자이토 트립" },
            { href: "/ko/radar/", label: "여행 데이터 레이더" },
            { label: category.ko },
          ]}
        />

        <p className="eyebrow mt-6">NATIONWIDE · {category.noun}</p>
        <h1 className="display mt-2 text-[30px] leading-[1.2] md:text-[44px]">
          전국 {category.ko} {list.length.toLocaleString("ko-KR")}곳
        </h1>
        <p className="mt-4 max-w-3xl text-[13.5px] leading-relaxed text-muted">
          {formatDate(radar.generatedAt)} 수집 기준입니다. 시도를 고르면 그 지역만 따로 볼 수 있고, 각 항목의 지도
          링크로 바로 위치를 확인할 수 있습니다.
        </p>

        <CategoryHero category={category.code} />

        <section className="mt-10">
          <h2 className="text-[17px] font-bold text-ink">시도별 건수</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 md:grid-cols-4">
            {perProvince.map(({ province, count }) => (
              <li key={province.code} className="border-b border-line/70">
                <Link
                  href={`/ko/radar/${province.code}/${category.code}/`}
                  className="flex items-baseline justify-between gap-2 py-2.5 hover:text-gold"
                >
                  <span className="text-[13.5px] font-semibold text-ink">{province.short}</span>
                  <span className="text-[12px] tabular-nums text-muted">{count.toLocaleString("ko-KR")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-y border-line py-2">
          <ItemList itemsSignal={list.slice(0, 60)} showProvince />
        </section>
        {list.length > 60 && (
          <p className="mt-3 text-[12.5px] text-muted">
            위에는 상위 60곳만 실었습니다. 전체 {list.length.toLocaleString("ko-KR")}곳은 시도 페이지에서 빠짐없이 볼 수
            있습니다.
          </p>
        )}

        <section className="mt-8">
          <h2 className="text-[15px] font-bold text-ink">다른 테마</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {categoriesWithPlaced()
              .filter((entry) => entry.code !== category.code)
              .map((entry) => (
                <Link
                  key={entry.code}
                  href={`/ko/theme/${entry.code}/`}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] font-semibold text-ink transition hover:border-gold hover:text-gold"
                >
                  {entry.ko}
                </Link>
              ))}
          </div>
        </section>

        <RadarFooterNote />
      </div>
    </PageShell>
  );
}
