import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadata } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadata("hubs");

export default function HubsIndexPage() {
  return <PlaceHubPage category="hubs" locale="ko" />;
}
