import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { FestivalGuideView } from "@/components/festival-guide-view";
import { site } from "@/config/site";
import { festivalBySlug, festivalGuides } from "@/data/festival-guides";
import { getDict } from "@/i18n";
import { festivalMetaDescriptionEn } from "@/lib/festival-seo";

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
  const canonical = `/en/festivals/${guide.slug}/`;
  const schedule = guide.datesConfirmed ? `${guide.startISO} ~ ${guide.endISO}` : "2027 dates not announced yet";
  return {
    title: `${guide.nameEn} — Korea Festival Guide 2027`,
    description: festivalMetaDescriptionEn(guide),
    alternates: {
      canonical,
      languages: {
        ko: `/festivals/${guide.slug}/`,
        en: canonical,
      },
    },
    openGraph: {
      title: `${guide.nameEn} | BIZAITO TRIP`,
      description: `${guide.en.summary} ${schedule}.`,
      url: `${site.url}${canonical}`,
      siteName: site.nameEn,
      locale: "en_US",
      type: "website",
      images: [{ url: guide.cover, width: 1200, height: 675, alt: `${guide.nameEn} photo` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.nameEn} | BIZAITO TRIP`,
      description: `${guide.en.summary} ${schedule}.`,
      images: [guide.cover],
    },
  };
}

export default async function FestivalDetailEnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = festivalBySlug(slug);
  if (!guide) notFound();
  const dict = getDict("en");
  const url = `${site.url}/en/festivals/${guide.slug}/`;
  const festivalLd = {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: guide.nameEn,
    alternateName: guide.name,
    description: guide.en.summary,
    image: [`${site.url}${guide.cover}`],
    url,
    inLanguage: "en",
    location: {
      "@type": "Place",
      name: guide.venue,
      address: { "@type": "PostalAddress", streetAddress: guide.address, addressCountry: "KR" },
      geo: { "@type": "GeoCoordinates", latitude: guide.lat, longitude: guide.lng },
    },
    organizer: { "@type": "Organization", name: guide.organizer },
    ...(guide.datesConfirmed ? { startDate: guide.startISO, endDate: guide.endISO } : {}),
  };

  return (
    <PageShell locale="en" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(festivalLd) }} />
      <FestivalGuideView guide={guide} locale="en" />
    </PageShell>
  );
}
