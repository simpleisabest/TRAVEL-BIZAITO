import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ExpoGuideView } from "@/components/expo-guide-view";
import { site } from "@/config/site";
import { expoBySlug, expoGuides, expoPath } from "@/data/expo-guides";
import { getDict } from "@/i18n";
import { expoMetaDescription } from "@/lib/expo-seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return expoGuides.map((expo) => ({ slug: expo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = expoBySlug(slug);
  if (!guide) return {};
  const canonical = expoPath(guide.slug);
  const title = `${guide.name} — 2027 일정·장소·관람 안내`;
  const description = expoMetaDescription(guide);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ko: canonical,
        en: `/en/expos/${guide.slug}/`,
      },
    },
    openGraph: {
      title: `${guide.name} | 비자이토 트립 전시회 가이드`,
      description: `${guide.tagline} · ${guide.dates2027}`,
      url: `${site.url}${canonical}`,
      siteName: site.name,
      locale: "ko_KR",
      type: "website",
      images: [{ url: guide.cover, width: 1200, height: 675, alt: `${guide.venue} 전시장 사진` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.name} | 비자이토 트립`,
      description: `${guide.tagline} · ${guide.dates2027}`,
      images: [guide.cover],
    },
  };
}

export default async function ExpoDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = expoBySlug(slug);
  if (!guide) notFound();
  const dict = getDict("ko");
  const url = `${site.url}/expos/${guide.slug}/`;

  const eventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: guide.name,
    alternateName: guide.nameEn,
    description: `${guide.tagline} ${guide.summary[0]}`,
    image: [`${site.url}${guide.cover}`, `${site.url}${guide.qrPng}`],
    url,
    inLanguage: "ko",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    startDate: guide.startISO,
    endDate: guide.endISO,
    location: {
      "@type": "Place",
      name: guide.venue,
      address: { "@type": "PostalAddress", streetAddress: guide.address, addressCountry: "KR" },
      geo: { "@type": "GeoCoordinates", latitude: guide.lat, longitude: guide.lng },
    },
    organizer: { "@type": "Organization", name: guide.organizer },
    keywords: [guide.category, guide.venueShort, guide.region].join(", "),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "전시회 가이드", item: `${site.url}/expos/` },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <ExpoGuideView guide={guide} locale="ko" />
    </PageShell>
  );
}
