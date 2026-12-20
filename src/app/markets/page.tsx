import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadata } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadata("markets");

export default function MarketsIndexPage() {
  return <PlaceHubPage category="markets" locale="ko" />;
}
