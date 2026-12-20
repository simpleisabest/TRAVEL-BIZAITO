import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ExpoGuideView } from "@/components/expo-guide-view";
import { site } from "@/config/site";
import { expoBySlug, expoGuides } from "@/data/expo-guides";
import { getDict } from "@/i18n";
import { expoMetaDescriptionEn } from "@/lib/expo-seo";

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
  const canonical = `/en/expos/${guide.slug}/`;
  return {
    title: `${guide.nameEn} — Korea Exhibition Guide 2027`,
    description: expoMetaDescriptionEn(guide),
    alternates: {
      canonical,
      languages: {
        ko: `/expos/${guide.slug}/`,
        en: canonical,
      },
    },
    openGraph: {
      title: `${guide.nameEn} | BIZAITO TRIP`,
      description: `${guide.en.summary} ${guide.startISO} ~ ${guide.endISO}.`,
      url: `${site.url}${canonical}`,
      siteName: site.nameEn,
      locale: "en_US",
      type: "website",
      images: [{ url: guide.cover, width: 1200, height: 675, alt: `${guide.venueEn} photo` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.nameEn} | BIZAITO TRIP`,
      description: `${guide.en.summary} ${guide.startISO} ~ ${guide.endISO}.`,
      images: [guide.cover],
    },
  };
}

export default async function ExpoDetailEnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = expoBySlug(slug);
  if (!guide) notFound();
  const dict = getDict("en");
  const url = `${site.url}/en/expos/${guide.slug}/`;
  const eventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: guide.nameEn,
    alternateName: guide.name,
    description: guide.en.summary,
    image: [`${site.url}${guide.cover}`],
    url,
    inLanguage: "en",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    startDate: guide.startISO,
    endDate: guide.endISO,
    location: {
      "@type": "Place",
      name: guide.venueEn,
      address: { "@type": "PostalAddress", streetAddress: guide.address, addressCountry: "KR" },
      geo: { "@type": "GeoCoordinates", latitude: guide.lat, longitude: guide.lng },
    },
    organizer: { "@type": "Organization", name: guide.organizer },
  };

  return (
    <PageShell locale="en" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <ExpoGuideView guide={guide} locale="en" />
    </PageShell>
  );
}
