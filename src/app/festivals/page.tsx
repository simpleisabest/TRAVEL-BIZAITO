import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { FestivalIndexView } from "@/components/festival-index-view";
import { site } from "@/config/site";
import { festivalGuides } from "@/data/festival-guides";
import { getDict } from "@/i18n";

const canonical = "/festivals/";

export const metadata: Metadata = {
  title: "전국 대표 축제 가이드 2027 — 일정·장소·교통·주차·QR",
  description: `한국관광공사 TourAPI와 주최측 공개 자료를 바탕으로 전국 대표 축제 ${festivalGuides.length}곳의 일정·장소·교통·주차·주변 정보를 정리한 여행 정보 안내입니다. 축제별 고유 QR 코드와 주소 목록을 함께 제공합니다.`,
  alternates: {
    canonical,
    languages: {
      ko: "/festivals/",
      en: "/en/festivals/",
    },
  },
  openGraph: {
    title: "전국 대표 축제 가이드 2027 | 비자이토 트립",
    description: `전국 대표 축제 ${festivalGuides.length}곳의 2027 일정·장소·교통·주차·주변 정보를 한곳에. 축제별 고유 QR 코드 포함.`,
    url: `${site.url}/festivals/`,
    siteName: site.name,
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: "비자이토 트립 전국 대표 축제 가이드" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "전국 대표 축제 가이드 2027 | 비자이토 트립",
    description: `전국 대표 축제 ${festivalGuides.length}곳의 일정·장소·교통·주차·주변 정보를 한곳에.`,
    images: ["/logo/trip-og.png"],
  },
};

export default function FestivalsIndexPage() {
  const dict = getDict("ko");
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "전국 대표 축제 가이드 2027",
    url: `${site.url}${canonical}`,
    numberOfItems: festivalGuides.length,
    itemListElement: festivalGuides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.name,
      url: `${site.url}/festivals/${guide.slug}/`,
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "축제 가이드", item: `${site.url}${canonical}` },
    ],
  };

  return (
    <PageShell locale="ko" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <FestivalIndexView />
    </PageShell>
  );
}
