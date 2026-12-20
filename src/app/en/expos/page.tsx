import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ExpoIndexViewEn } from "@/components/expo-index-view";
import { site } from "@/config/site";
import { expoGuides } from "@/data/expo-guides";
import { getDict } from "@/i18n";

export const metadata: Metadata = {
  title: "Korea Exhibition & Expo Guide 2027 (Jan–Mar) — Dates, Venues & QR",
  description: `English outline of ${expoGuides.length} exhibitions and expos across Korea's six major venues, January–March 2027: dates, venues, halls and QR codes. Exhibition information only.`,
  alternates: {
    canonical: "/en/expos/",
    languages: {
      ko: "/expos/",
      en: "/en/expos/",
    },
  },
  openGraph: {
    title: "Korea Exhibition & Expo Guide 2027 | BIZAITO TRIP",
    description: `Dates, venues and practical notes for ${expoGuides.length} exhibitions and expos across Korea, January–March 2027.`,
    url: `${site.url}/en/expos/`,
    siteName: site.nameEn,
    locale: "en_US",
    type: "website",
    images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: "BIZAITO TRIP Korea exhibition guide" }],
  },
};

export default function ExposIndexEnPage() {
  const dict = getDict("en");
  return (
    <PageShell locale="en" dict={dict}>
      <ExpoIndexViewEn />
    </PageShell>
  );
}
