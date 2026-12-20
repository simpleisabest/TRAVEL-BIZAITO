import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadataEn } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadataEn("hubs");

export default function HubsIndexEnPage() {
  return <PlaceHubPage category="hubs" locale="en" />;
}
