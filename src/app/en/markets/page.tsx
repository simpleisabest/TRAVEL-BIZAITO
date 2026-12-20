import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadataEn } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadataEn("markets");

export default function MarketsIndexEnPage() {
  return <PlaceHubPage category="markets" locale="en" />;
}
