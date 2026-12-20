import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadataEn } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadataEn("hotspots");

export default function HotspotsIndexEnPage() {
  return <PlaceHubPage category="hotspots" locale="en" />;
}
