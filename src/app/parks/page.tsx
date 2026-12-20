import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadata } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadata("parks");

export default function ParksIndexPage() {
  return <PlaceHubPage category="parks" locale="ko" />;
}
