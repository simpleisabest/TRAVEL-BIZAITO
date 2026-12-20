import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { FestivalIndexViewEn } from "@/components/festival-index-view";
import { site } from "@/config/site";
import { festivalGuides } from "@/data/festival-guides";
import { getDict } from "@/i18n";

export const metadata: Metadata = {
  title: "Korea Festival Guide 2027 — Dates, Venues & QR",
  description: `English outline of ${festivalGuides.length} major festivals in Korea: dates, venues and QR codes. Based on Korea Tourism Organization data. Travel information only.`,
  alternates: {
    canonical: "/en/festivals/",
    languages: {
      ko: "/festivals/",
      en: "/en/festivals/",
    },
  },
  openGraph: {
    title: "Korea Festival Guide 2027 | BIZAITO TRIP",
    description: `Dates, venues and practical notes for ${festivalGuides.length} major festivals in Korea.`,
    url: `${site.url}/en/festivals/`,
    siteName: site.nameEn,
    locale: "en_US",
    type: "website",
    images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: "BIZAITO TRIP Korea festival guide" }],
  },
};

export default function FestivalsIndexEnPage() {
  const dict = getDict("en");
  return (
    <PageShell locale="en" dict={dict}>
      <FestivalIndexViewEn />
    </PageShell>
  );
}
