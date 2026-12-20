import type { Metadata } from "next";
import { PlaceDetailPage } from "@/components/place-detail-page";
import { hubFor } from "@/data/place-categories";
import { placeDetailMetadata } from "@/lib/place-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return hubFor("campus").guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return placeDetailMetadata("campus", slug);
}

export default async function CampusDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PlaceDetailPage category="campus" slug={slug} locale="ko" />;
}
