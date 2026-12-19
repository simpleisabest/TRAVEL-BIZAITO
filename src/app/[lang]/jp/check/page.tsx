import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SourceNote } from "@/components/source-note";
import { JpCheck } from "@/components/jp-check";
import { JpEmergencyCard } from "@/components/jp-emergency-card";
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
    locale === "ko" ? "일본 입국·준비물 자가진단 — 비자·Visit Japan Web·운전·반려동물" : "Japan entry & preparation self-check";
  const description =
    locale === "ko"
      ? "국적·체류 목적·기간·운전·반려동물 여부를 고르면 일본 입국에 필요한 절차와 준비물, 공식 확인 링크(외무성·주한일본대사관·출입국재류관리청·Visit Japan Web)를 한 장으로 정리합니다."
      : "Check Japan entry steps by nationality, purpose, length, driving and pets — with official links to MOFA, the Embassy and Visit Japan Web.";
  return {
    title,
    description,
    alternates: jpAlternates(locale, "check"),
    openGraph: {
      title,
      description,
      url: `${site.url}${jpCanonical(locale, "check")}`,
      siteName: site.name,
      images: [{ url: "/blog-images/jp-2.jpg", width: 1400, height: 900, alt: locale === "ko" ? "일본 입국 자가진단" : "Japan entry self-check" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/blog-images/jp-2.jpg"] },
  };
}

export default async function JpCheckPage({ params }: { params: Promise<{ lang: string }> }) {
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
        { "@type": "ListItem", position: 3, name: locale === "ko" ? "입국·준비물 자가진단" : "Entry & preparation self-check", item: `${site.url}/${locale}/jp/check/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: locale === "ko" ? "일본 입국·준비물 자가진단" : "Japan entry & preparation self-check",
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      url: `${site.url}/${locale}/jp/check/`,
      inLanguage: locale,
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: locale === "ko" ? "한국 여권으로 일본에 비자 없이 갈 수 있나요?" : "Can Koreans enter Japan visa-free?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              locale === "ko"
                ? "대한민국 여권 소지자는 관광·상용 등 단기 체류(90일 이내)에서 비자 없이 입국할 수 있습니다. 규정은 바뀔 수 있으니 출발 전 주한일본대사관과 일본 외무성 공지로 확인하세요."
                : "With a Republic of Korea passport, short stays (up to 90 days) for tourism or business are visa-free. Rules can change — confirm with the Embassy of Japan and MOFA before departure.",
          },
        },
        {
          "@type": "Question",
          name: locale === "ko" ? "Visit Japan Web은 무엇인가요?" : "What is Visit Japan Web?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              locale === "ko"
                ? "일본 입국·세관·면세 절차를 미리 온라인으로 등록해 QR 코드로 처리하는 정부 서비스입니다. 출발 전에 등록해 두면 공항에서 시간을 줄일 수 있습니다."
                : "A Japanese government service to pre-register immigration, customs and tax-free procedures online and use QR codes. Registering before departure saves time at the airport.",
          },
        },
      ],
    },
  ];

  return (
    <PageShell locale={locale} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-8 md:py-12">
        <JpToolHeader
          locale={locale}
          tool="check"
          title={locale === "ko" ? "일본 입국·준비물 자가진단" : "Japan entry & preparation self-check"}
          intro={
            locale === "ko"
              ? "국적·목적·기간·운전·반려동물 여부를 고르면 필요한 절차와 준비물, 공식 확인 링크를 정리해 드립니다. 규정은 임의로 지어내지 않고 공식 기관 링크를 함께 답니다."
              : "Choose nationality, purpose, length, driving and pets to get the steps, packing list and official links. We never invent rules — every claim links to an official authority."
          }
        />

        <JpCheck locale={locale} />

        <JpEmergencyCard locale={locale} />

        <JpToolNav locale={locale} current="check" />

        <SourceNote
          locale={locale}
          generatedAt={jp.generatedAt}
          items={[
            { id: "mofa", ko: "일본 외무성 비자 안내", en: "MOFA Japan — Visa information", url: "https://www.mofa.go.jp/mofaj/toko/visa/index.html" },
            { id: "embassy", ko: "주한일본대사관", en: "Embassy of Japan in Korea", url: "https://www.kr.emb-japan.go.jp/" },
            { id: "isa", ko: "출입국재류관리청", en: "Immigration Services Agency", url: "https://www.moj.go.jp/isa/" },
            { id: "vjw", ko: "Visit Japan Web (디지털청)", en: "Visit Japan Web (Digital Agency)", url: "https://services.digital.go.jp/visit-japan-web/" },
            { id: "aqs", ko: "농림수산성 동물검역소", en: "MAFF Animal Quarantine Service", url: "https://www.maff.go.jp/aqs/" },
            { id: "npa", ko: "일본 경찰청", en: "National Police Agency", url: "https://www.npa.go.jp/" },
          ]}
          note={{
            ko: "이 자가진단은 공식 안내를 찾기 쉽게 정리한 참고 도구입니다. 비자·입국 규정은 반드시 출발 전 공식 기관에서 최종 확인하세요.",
            en: "This self-check is a guide to official information. Always confirm visa and entry rules with the official authorities before departure.",
          }}
        />
      </div>
    </PageShell>
  );
}
