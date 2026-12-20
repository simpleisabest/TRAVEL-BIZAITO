import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { FestivalGuideView } from "@/components/festival-guide-view";
import { site } from "@/config/site";
import { festivalBySlug, festivalGuides, festivalPath } from "@/data/festival-guides";
import { getDict } from "@/i18n";
import { festivalMetaDescription } from "@/lib/festival-seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return festivalGuides.map((festival) => ({ slug: festival.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = festivalBySlug(slug);
  if (!guide) return {};
  const canonical = festivalPath(guide.slug);
  const schedule = guide.datesConfirmed ? guide.dates2027 : `2027년 일정 미발표 · ${guide.lastKnownDates}`;
  const title = `${guide.name} — 2027 일정·장소·교통·주차 안내`;
  const description = festivalMetaDescription(guide);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ko: canonical,
        en: `/en/festivals/${guide.slug}/`,
      },
    },
    openGraph: {
      title: `${guide.name} | 비자이토 트립 축제 가이드`,
      description: `${guide.tagline} · ${schedule}`,
      url: `${site.url}${canonical}`,
      siteName: site.name,
      locale: "ko_KR",
      type: "website",
      images: [{ url: guide.cover, width: 1200, height: 675, alt: `${guide.name} 대표 사진` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.name} | 비자이토 트립`,
      description: `${guide.tagline} · ${schedule}`,
      images: [guide.cover],
    },
  };
}

export default async function FestivalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = festivalBySlug(slug);
  if (!guide) notFound();
  const dict = getDict("ko");
  const url = `${site.url}/festivals/${guide.slug}/`;

  const festivalLd = {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: guide.name,
    alternateName: guide.nameEn,
    description: `${guide.tagline} ${guide.summary[0]}`,
    image: [`${site.url}${guide.cover}`, `${site.url}${guide.qrPng}`],
    url,
    inLanguage: "ko",
    location: {
      "@type": "Place",
      name: guide.venue,
      address: { "@type": "PostalAddress", streetAddress: guide.address, addressCountry: "KR" },
      geo: { "@type": "GeoCoordinates", latitude: guide.lat, longitude: guide.lng },
    },
    organizer: { "@type": "Organization", name: guide.organizer },
    ...(guide.datesConfirmed ? { startDate: guide.startISO, endDate: guide.endISO } : {}),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "축제 가이드", item: `${site.url}/festivals/` },
      { "@type": "ListItem", position: 3, name: guide.name, item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };

  return (
    <PageShell locale="ko" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(festivalLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <FestivalGuideView guide={guide} locale="ko" />
    </PageShell>
  );
}
