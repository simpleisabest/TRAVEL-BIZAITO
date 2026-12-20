import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadataEn } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadataEn("parks");

export default function ParksIndexEnPage() {
  return <PlaceHubPage category="parks" locale="en" />;
}
