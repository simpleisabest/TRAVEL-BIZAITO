import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadata } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadata("hotspots");

export default function HotspotsIndexPage() {
  return <PlaceHubPage category="hotspots" locale="ko" />;
}
