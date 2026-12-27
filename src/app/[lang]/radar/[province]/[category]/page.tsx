import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { CategoryChips, ItemList, RadarBreadcrumb, RadarFooterNote } from "@/components/radar-view";
import { site } from "@/config/site";
import { getDict, isLocale, locales } from "@/i18n";
import { siteOgImage } from "@/lib/og-image";
import {
  categoriesWithData,
  categoryByCode,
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
    .flatMap((lang) =>
      provinces.flatMap((province) =>
        categoriesWithData(province.code).map((category) => ({
          lang,
          province: province.code,
          category: category.code,
        })),
      ),
    );
}

function aggregates(list: ReturnType<typeof itemsOf>): string[] {
  const facts: string[] = [];
  const withElevation = list.filter((item) => item.elevation !== null);
  if (withElevation.length > 0) {
    const highest = sortItems(withElevation)[0];
    const lowest = sortItems(withElevation).at(-1);
    facts.push(`가장 높은 곳 ${highest.name} 해발 ${highest.elevation?.toLocaleString("ko-KR")}m`);
    if (lowest && lowest.elevation !== null && highest.elevation !== lowest.elevation) {
      const average = Math.round(
        withElevation.reduce((sum, item) => sum + (item.elevation ?? 0), 0) / withElevation.length,
      );
      facts.push(`평균 해발 ${average.toLocaleString("ko-KR")}m`);
    }
  }
  const withWebsite = list.filter((item) => item.website).length;
  if (withWebsite > 0) facts.push(`공식 홈페이지 확인 ${withWebsite}곳`);
  const withDetail = list.filter((item) => item.sitelinks > 0).length;
  if (withDetail > 0) facts.push(`문서 연결 ${withDetail}곳`);
  facts.push(`좌표 확인 ${list.filter((item) => item.lat !== null).length}곳`);
  return facts;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; province: string; category: string }>;
}): Promise<Metadata> {
  const { lang, province: provinceCode, category: categoryCode } = await params;
  const province = provinceByCode.get(provinceCode);
  const category = categoryByCode.get(categoryCode as never);
  if (!isLocale(lang) || lang !== "ko" || !province || !category) return {};
  const list = itemsOf(province.code, category.code);
  // 2026-12-24 CTR 개선: 검색어(예: "부산 산")에 그대로 닿는 앞머리 + 실제 항목 이름·높이를 스니펫에 넣는다.
  const lead = sortItems(list).slice(0, 3);
  const leadNames = lead.map((item) => item.name).join("·");
  const leadLine = lead
    .map((item) => (item.elevation !== null ? `${item.name} ${item.elevation.toLocaleString("ko-KR")}m` : item.name))
    .join(" · ");
  const ogTitle = `${province.short} ${category.ko} ${list.length}곳 | 비자이토 트립`;
  const ogDescription = `${leadLine} 등 ${list.length}곳 — ${aggregates(list).join(" · ")}`;
  return {
    title: `${province.short} ${category.ko} ${list.length}곳 — ${leadNames} 위치·지도`,
    description: `${province.ko} ${category.ko} ${list.length}곳. ${leadLine} 등 위치·좌표·지도 링크를 한 페이지에 정리했습니다. ${formatDate(radar.generatedAt)} 기준.`,
    alternates: { canonical: `/ko/radar/${province.code}/${category.code}/` },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${site.url}/ko/radar/${province.code}/${category.code}/`,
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

export default async function ProvinceCategoryPage({
  params,
}: {
  params: Promise<{ lang: string; province: string; category: string }>;
}) {
  const { lang, province: provinceCode, category: categoryCode } = await params;
  const province = provinceByCode.get(provinceCode);
  const category = categoryByCode.get(categoryCode as never);
  if (!isLocale(lang) || lang !== "ko" || !province || !category) notFound();
  const dict = getDict(lang);

  const list = sortItems(itemsOf(province.code, category.code));
  if (list.length === 0) notFound();

  const facts = aggregates(list);
  const otherChips = categoriesWithData(province.code).filter((chip) => chip.code !== category.code);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${province.ko} ${category.ko} 목록`,
    numberOfItems: list.length,
    itemListElement: list.slice(0, 30).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.lat !== null && item.lng !== null
        ? { item: { "@type": "Place", name: item.name, geo: { "@type": "GeoCoordinates", latitude: item.lat, longitude: item.lng } } }
        : {}),
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "여행 데이터 레이더", item: `${site.url}/ko/radar/` },
      { "@type": "ListItem", position: 3, name: province.ko, item: `${site.url}/ko/radar/${province.code}/` },
      {
        "@type": "ListItem",
        position: 4,
        name: category.ko,
        item: `${site.url}/ko/radar/${province.code}/${category.code}/`,
      },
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
            { href: `/ko/radar/${province.code}/`, label: province.ko },
            { label: category.ko },
          ]}
        />

        <p className="eyebrow mt-6">
          {province.short.toUpperCase()} · {category.ko}
        </p>
        <h1 className="display mt-2 text-[30px] leading-[1.2] md:text-[42px]">
          {province.short} {category.ko} {list.length.toLocaleString("ko-KR")}곳
        </h1>
        <p className="mt-4 max-w-3xl text-[13.5px] leading-relaxed text-muted">
          {facts.join(" · ")}. 이름·좌표·해발은 공개 데이터에서 받은 값 그대로이고, 방문 전 운영 여부는 지도나 원본
          안내에서 확인하세요.
        </p>

        <section className="mt-8 border-y border-line py-2">
          <ItemList itemsSignal={list} />
        </section>

        <section className="mt-10">
          <h2 className="text-[15px] font-bold text-ink">{province.ko}의 다른 분류</h2>
          <div className="mt-3">
            <CategoryChips provinceCode={province.code} chips={otherChips} />
          </div>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[12.5px]">
            <Link href={`/ko/radar/${province.code}/`} className="font-semibold text-gold hover:underline">
              {province.ko} 전체 데이터
            </Link>
            <Link href={`/ko/theme/${category.code}/`} className="font-semibold text-gold hover:underline">
              전국 {category.ko} 보기
            </Link>
            <Link href="/ko/radar/" className="text-muted hover:text-ink">
              수집 현황·출처
            </Link>
          </div>
        </section>

        <RadarFooterNote />
      </div>
    </PageShell>
  );
}
