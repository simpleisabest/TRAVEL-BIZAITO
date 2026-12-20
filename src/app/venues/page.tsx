import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadata } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadata("venues");

export default function VenuesIndexPage() {
  return <PlaceHubPage category="venues" locale="ko" />;
}
