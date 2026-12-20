import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { PlaceGuideView } from "@/components/place-guide-view";
import { site } from "@/config/site";
import { guideFor, hubFor } from "@/data/place-categories";
import type { PlaceCategory } from "@/data/place-guide";
import { getDict } from "@/i18n";

/** /markets/[slug]/ · /hotspots/[slug]/ · /venues/[slug]/ 공통 상세 페이지 뼈대 */
export function PlaceDetailPage({
  category,
  slug,
  locale,
}: {
  category: PlaceCategory;
  slug: string;
  locale: "ko" | "en";
}) {
  const guide = guideFor(category, slug);
  if (!guide) notFound();
  const dict = getDict(locale);
  const hub = hubFor(category);
  const url = `${site.url}/${locale === "ko" ? category : `en/${category}`}/${guide.slug}/`;
  const placeType = category === "venues" ? "EventVenue" : "TouristAttraction";

  const placeLd = {
    "@context": "https://schema.org",
    "@type": placeType,
    name: locale === "ko" ? guide.name : guide.nameEn,
    alternateName: locale === "ko" ? guide.nameEn : guide.name,
    description: locale === "ko" ? `${guide.tagline} ${guide.summary[0]}` : guide.en.summary,
    image: [`${site.url}${guide.cover}`, `${site.url}${guide.qrPng}`],
    url,
    inLanguage: locale,
    address: {
      "@type": "PostalAddress",
      streetAddress: guide.address,
      addressCountry: "KR",
    },
    geo: { "@type": "GeoCoordinates", latitude: guide.lat, longitude: guide.lng },
    touristType: guide.typeLabel,
    keywords: [guide.name, guide.typeLabel, guide.region, hub.ko.crumb].join(", "),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP", item: `${site.url}/${locale}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "ko" ? hub.ko.crumb : hub.en.crumb,
        item: `${site.url}${locale === "ko" ? `/${category}/` : `/en/${category}/`}`,
      },
      { "@type": "ListItem", position: 3, name: locale === "ko" ? guide.name : guide.nameEn, item: url },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeLd) }} />
      {locale === "ko" ? (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        </>
      ) : null}
      <PlaceGuideView category={category} guide={guide} locale={locale} />
    </PageShell>
  );
}
