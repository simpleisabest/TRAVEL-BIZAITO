import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SourceNote } from "@/components/source-note";
import { JpChecklist } from "@/components/jp-checklist";
import { JpToolHeader, JpToolNav, jpAlternates, jpCanonical } from "../shared";
import { site } from "@/config/site";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { jp } from "@/lib/japan";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "ko") as Locale;
  const title =
    locale === "ko" ? "일본 여행 맞춤 체크리스트 — 동반자·계절·관심사별" : "Japan trip custom checklist — by companion, season, interests";
  const description =
    locale === "ko"
      ? "동반자·계절·관심사·운전·반려동물 여부를 고르면 일본 여행 출발 전 준비 항목을 만들어 줍니다. 체크한 내용은 이 브라우저에만 저장되고, 순수 텍스트로 복사할 수 있습니다."
      : "Choose companions, season, interests, driving and pets to build your Japan pre-departure checklist. Ticks stay in this browser only and copy as plain text.";
  return {
    title,
    description,
    alternates: jpAlternates(locale, "checklist"),
    openGraph: {
      title,
      description,
      url: `${site.url}${jpCanonical(locale, "checklist")}`,
      siteName: site.name,
      images: [{ url: "/blog-images/jp-2.jpg", width: 1400, height: 900, alt: locale === "ko" ? "일본 여행 체크리스트" : "Japan trip checklist" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/blog-images/jp-2.jpg"] },
  };
}

export default async function JpChecklistPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDict(locale);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP", item: `${site.url}/${locale}/` },
        { "@type": "ListItem", position: 2, name: locale === "ko" ? "일본" : "Japan", item: `${site.url}/${locale}/jp/` },
        { "@type": "ListItem", position: 3, name: locale === "ko" ? "맞춤 체크리스트" : "Personal checklist", item: `${site.url}/${locale}/jp/checklist/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: locale === "ko" ? "일본 여행 맞춤 체크리스트" : "Japan trip custom checklist",
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      url: `${site.url}/${locale}/jp/checklist/`,
      inLanguage: locale,
      isAccessibleForFree: true,
    },
  ];

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-8 md:py-12">
        <JpToolHeader
          locale={locale}
          tool="checklist"
          title={locale === "ko" ? "일본 여행 맞춤 체크리스트" : "Japan trip custom checklist"}
          intro={
            locale === "ko"
              ? "동반자·계절·관심사와 운전·반려동물·장기 체류 여부를 고르면 출발 전에 챙길 항목을 만들어 드립니다. 체크한 내용은 이 브라우저에만 저장됩니다."
              : "Pick companions, season, interests, driving, pets or a long stay to build your pre-departure list. Ticks are stored in this browser only."
          }
        />

        <JpChecklist locale={locale} />

        <JpToolNav locale={locale} current="checklist" />

        <SourceNote
          locale={locale}
          generatedAt={jp.generatedAt}
          items={[
            { id: "seed", ko: "체크리스트 항목: 비자이토 트립 일본 준비 시드 + 공식 기관 안내 요약", en: "Checklist items: BIZAITO TRIP Japan preparation seed plus official guidance summaries" },
            { id: "mofa", ko: "일본 외무성 비자 안내", en: "MOFA Japan — Visa information", url: "https://www.mofa.go.jp/mofaj/toko/visa/index.html" },
            { id: "vjw", ko: "Visit Japan Web", en: "Visit Japan Web", url: "https://services.digital.go.jp/visit-japan-web/" },
          ]}
          note={{
            ko: "체크리스트는 참고용입니다. 비자·입국·동물검역 규정은 출발 전 공식 기관에서 확인하세요. 체크 상태는 서버로 전송되지 않습니다.",
            en: "For reference only. Confirm visa, entry and animal quarantine rules with official authorities. Ticks are never sent to a server.",
          }}
        />
      </div>
    </PageShell>
  );
}
