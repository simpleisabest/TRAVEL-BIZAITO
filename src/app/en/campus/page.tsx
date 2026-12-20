import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadataEn } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadataEn("campus");

export default function CampusIndexEnPage() {
  return <PlaceHubPage category="campus" locale="en" />;
}
