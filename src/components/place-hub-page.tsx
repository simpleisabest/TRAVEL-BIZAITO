import { PageShell } from "@/components/page-shell";
import { PlaceIndexView, PlaceIndexViewEn } from "@/components/place-index-view";
import { site } from "@/config/site";
import { hubFor } from "@/data/place-categories";
import type { PlaceCategory } from "@/data/place-guide";
import { getDict } from "@/i18n";

/** /markets/ · /hotspots/ · /venues/ (+ /en/…) 공통 허브 페이지 뼈대 */
export function PlaceHubPage({ category, locale }: { category: PlaceCategory; locale: "ko" | "en" }) {
  const hub = hubFor(category);
  const dict = getDict(locale);
  const canonical = locale === "ko" ? `/${category}/` : `/en/${category}/`;
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: hub.ko.title,
    url: `${site.url}${canonical}`,
    numberOfItems: hub.guides.length,
    itemListElement: hub.guides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.name,
      url: `${site.url}/${category}/${guide.slug}/`,
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: hub.ko.crumb, item: `${site.url}/${category}/` },
    ],
  };

  return (
    <PageShell locale={locale} dict={dict}>
      {locale === "ko" ? (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
          <PlaceIndexView category={category} />
        </>
      ) : (
        <PlaceIndexViewEn category={category} />
      )}
    </PageShell>
  );
}
