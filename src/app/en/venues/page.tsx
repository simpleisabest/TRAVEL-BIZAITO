import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadataEn } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadataEn("venues");

export default function VenuesIndexEnPage() {
  return <PlaceHubPage category="venues" locale="en" />;
}
