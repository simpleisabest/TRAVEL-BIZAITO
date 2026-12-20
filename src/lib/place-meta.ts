import type { Metadata } from "next";
import { site } from "@/config/site";
import { guideFor, hubFor } from "@/data/place-categories";
import type { PlaceCategory } from "@/data/place-guide";
import { placeMetaDescription, placeMetaDescriptionEn } from "@/lib/place-seo";

const ogImage = {
  url: "/logo/trip-og.png",
  width: 1200,
  height: 630,
  alt: "비자이토 트립 고밀집 핫플 가이드",
};

export function placeHubMetadata(category: PlaceCategory): Metadata {
  const hub = hubFor(category);
  const copy = hub.ko;
  const canonical = `/${category}/`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: { ko: canonical, en: `/en/${category}/` },
    },
    openGraph: {
      title: copy.ogTitle,
      description: copy.ogDescription,
      url: `${site.url}${canonical}`,
      siteName: site.name,
      locale: "ko_KR",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.twitterTitle,
      description: copy.twitterDescription,
      images: ["/logo/trip-og.png"],
    },
  };
}

export function placeHubMetadataEn(category: PlaceCategory): Metadata {
  const hub = hubFor(category);
  const copy = hub.en;
  const canonical = `/en/${category}/`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: { ko: `/${category}/`, en: canonical },
    },
    openGraph: {
      title: copy.ogTitle,
      description: copy.ogDescription,
      url: `${site.url}${canonical}`,
      siteName: site.nameEn,
      locale: "en_US",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.twitterTitle,
      description: copy.twitterDescription,
      images: ["/logo/trip-og.png"],
    },
  };
}

export function placeDetailMetadata(category: PlaceCategory, slug: string): Metadata {
  const guide = guideFor(category, slug);
  if (!guide) return {};
  const hub = hubFor(category);
  const canonical = `/${category}/${guide.slug}/`;
  const title = `${guide.name} — 위치·교통·주차·운영 안내`;
  const description = placeMetaDescription(guide);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { ko: canonical, en: `/en/${category}/${guide.slug}/` },
    },
    openGraph: {
      title: `${guide.name} | 비자이토 트립 ${hub.ko.crumb} 가이드`,
      description: `${guide.tagline} · ${guide.address}`,
      url: `${site.url}${canonical}`,
      siteName: site.name,
      locale: "ko_KR",
      type: "website",
      images: [{ url: guide.cover, width: 1200, height: 675, alt: `${guide.name} 대표 사진` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.name} | 비자이토 트립`,
      description: `${guide.tagline} · ${guide.address}`,
      images: [guide.cover],
    },
  };
}

export function placeDetailMetadataEn(category: PlaceCategory, slug: string): Metadata {
  const guide = guideFor(category, slug);
  if (!guide) return {};
  const canonical = `/en/${category}/${guide.slug}/`;
  return {
    title: `${guide.nameEn} — Korea Visitor Guide`,
    description: placeMetaDescriptionEn(guide),
    alternates: {
      canonical,
      languages: { ko: `/${category}/${guide.slug}/`, en: canonical },
    },
    openGraph: {
      title: `${guide.nameEn} | BIZAITO TRIP`,
      description: guide.en.summary,
      url: `${site.url}${canonical}`,
      siteName: site.nameEn,
      locale: "en_US",
      type: "website",
      images: [{ url: guide.cover, width: 1200, height: 675, alt: `${guide.nameEn} photo` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.nameEn} | BIZAITO TRIP`,
      description: guide.en.summary,
      images: [guide.cover],
    },
  };
}
