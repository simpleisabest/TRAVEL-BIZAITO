import type { Metadata } from "next";
import { PlaceHubPage } from "@/components/place-hub-page";
import { placeHubMetadata } from "@/lib/place-meta";

export const metadata: Metadata = placeHubMetadata("campus");

export default function CampusIndexPage() {
  return <PlaceHubPage category="campus" locale="ko" />;
}
