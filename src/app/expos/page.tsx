import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ExpoIndexView } from "@/components/expo-index-view";
import { site } from "@/config/site";
import { expoGuides } from "@/data/expo-guides";
import { getDict } from "@/i18n";

const canonical = "/expos/";

export const metadata: Metadata = {
  title: "전국 주요 전시회·박람회 가이드 2027 1~3월 — 일정·장소·교통·QR",
  description: `전국 6대 전시장에서 2027년 1~3월 열리는 전시회·박람회 ${expoGuides.length}곳의 일정·장소·관람 시간·입장료·교통·주차·주변 정보를 정리한 전시 정보 안내입니다. 전시회별 고유 QR 코드와 주소 목록을 함께 제공합니다.`,
  alternates: {
    canonical,
    languages: {
      ko: "/expos/",
      en: "/en/expos/",
    },
  },
  openGraph: {
    title: "전국 주요 전시회·박람회 가이드 2027 1~3월 | 비자이토 트립",
    description: `전국 6대 전시장의 2027년 1~3월 전시회·박람회 ${expoGuides.length}곳 일정·장소·관람 시간·입장료·교통·주차를 한곳에. 전시회별 고유 QR 코드 포함.`,
    url: `${site.url}/expos/`,
    siteName: site.name,
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: "비자이토 트립 전국 주요 전시회·박람회 가이드" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "전국 주요 전시회·박람회 가이드 2027 1~3월 | 비자이토 트립",
    description: `전국 6대 전시장에서 2027년 1~3월 열리는 전시회·박람회 ${expoGuides.length}곳을 한곳에.`,
    images: ["/logo/trip-og.png"],
  },
};

export default function ExposIndexPage() {
  const dict = getDict("ko");
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "전국 주요 전시회·박람회 가이드 2027 1~3월",
    url: `${site.url}${canonical}`,
    numberOfItems: expoGuides.length,
    itemListElement: expoGuides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.name,
      url: `${site.url}/expos/${guide.slug}/`,
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "전시회 가이드", item: `${site.url}${canonical}` },
    ],
  };

  return (
    <PageShell locale="ko" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ExpoIndexView />
    </PageShell>
  );
}
