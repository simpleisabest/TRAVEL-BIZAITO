import type { Metadata } from "next";
import { PlaceDetailPage } from "@/components/place-detail-page";
import { hubFor } from "@/data/place-categories";
import { placeDetailMetadataEn } from "@/lib/place-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return hubFor("parks").guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return placeDetailMetadataEn("parks", slug);
}

export default async function ParksDetailEnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PlaceDetailPage category="parks" slug={slug} locale="en" />;
}
