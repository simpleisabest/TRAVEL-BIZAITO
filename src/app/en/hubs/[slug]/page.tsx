import type { Metadata } from "next";
import { PlaceDetailPage } from "@/components/place-detail-page";
import { hubFor } from "@/data/place-categories";
import { placeDetailMetadataEn } from "@/lib/place-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return hubFor("hubs").guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return placeDetailMetadataEn("hubs", slug);
}

export default async function HubsDetailEnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PlaceDetailPage category="hubs" slug={slug} locale="en" />;
}
