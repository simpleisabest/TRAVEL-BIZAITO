import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { RadarBreadcrumb, RadarFooterNote } from "@/components/radar-view";
import { site } from "@/config/site";
import { festivals } from "@/data/festivals";
import { getDict, isLocale, locales } from "@/i18n";
import { siteOgImage } from "@/lib/og-image";
import {
  categoryByCode,
  detailItems,
  formatCoord,
  formatDate,
  itemsOf,
  nearest,
  provinceByCode,
  spotHref,
  spotPath,
} from "@/lib/radar";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales
    .filter((lang) => lang === "ko")
    .flatMap((lang) => detailItems.map((item) => ({ lang, id: item.sourceId.toLowerCase() })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  const item = detailItems.find((entry) => entry.sourceId.toLowerCase() === id);
  if (!isLocale(lang) || lang !== "ko" || !item) return {};
  const province = provinceByCode.get(item.province);
  const category = categoryByCode.get(item.category);
  const facts = [
    province ? `${province.ko}` : "",
    category ? category.ko : "",
    item.elevation !== null ? `해발 ${item.elevation.toLocaleString("ko-KR")}m` : "",
    item.lat !== null && item.lng !== null ? `좌표 ${formatCoord(item)}` : "",
  ].filter(Boolean);
  const ogTitle = `${item.name} | 비자이토 트립`;
  const ogDescription = facts.join(" · ");
  return {
    title: `${item.name}${item.nameEn ? ` (${item.nameEn})` : ""} — ${facts.slice(0, 2).join(" ")}`,
    description: `${item.name} 위치·지도·주변 정보. ${facts.join(" · ")}. ${formatDate(item.collectedAt)} 수집 데이터 기준.`,
    alternates: { canonical: spotPath(item) },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${site.url}${spotPath(item)}`,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [siteOgImage.url],
    },
  };
}

function FactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 border-b border-line/70 py-2.5 last:border-b-0">
      <dt className="w-[92px] shrink-0 text-[12px] font-semibold text-muted">{label}</dt>
      <dd className="min-w-0 flex-1 text-[13px] text-ink">{children}</dd>
    </div>
  );
}

export default async function SpotPage({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const { lang, id } = await params;
  const item = detailItems.find((entry) => entry.sourceId.toLowerCase() === id);
  if (!isLocale(lang) || lang !== "ko" || !item) notFound();
  const dict = getDict(lang);

  const province = provinceByCode.get(item.province);
  const category = categoryByCode.get(item.category);
  const nearbySame = nearest(item, undefined, { limit: 6, sameCategory: true });
  const nearbyOther = nearest(item, undefined, { limit: 6, sameCategory: false });
  const sameCategoryInProvince = itemsOf(item.province, item.category).filter((entry) => entry.id !== item.id);
  const festivalsHere = province ? festivals.filter((festival) => festival.place.ko.startsWith(province.short)) : [];
  const maps = [
    { label: "네이버지도", href: `https://map.naver.com/p/search/${encodeURIComponent(item.name)}` },
    { label: "카카오맵", href: `https://map.kakao.com/?q=${encodeURIComponent(item.name)}` },
    item.lat !== null && item.lng !== null
      ? { label: "구글지도", href: `https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lng}` }
      : { label: "구글지도", href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}` },
  ];

  const faq: { question: string; answer: string }[] = [];
  if (item.elevation !== null) {
    faq.push({
      question: `${item.name} 해발은 얼마인가요?`,
      answer: `공개 데이터 기준 해발 ${item.elevation.toLocaleString("ko-KR")}m 입니다(수집 ${formatDate(item.collectedAt)}).`,
    });
  }
  if (province) {
    faq.push({
      question: `${item.name}은 어디에 있나요?`,
      answer: `${province.ko}에 있습니다.${item.address ? ` 주소는 ${item.address}입니다.` : ""} 지도 링크로 바로 위치를 확인할 수 있습니다.`,
    });
  }
  if (category) {
    faq.push({
      question: `${item.name} 근처에 또 무엇이 있나요?`,
      answer:
        nearbyOther.length > 0
          ? `가까운 순서로 ${nearbyOther
              .slice(0, 3)
              .map((entry) => `${entry.item.name}(${Math.round(entry.metres / 100) / 10}km)`)
              .join(", ")} 등이 있습니다.`
          : "주변 항목은 아직 수집되지 않았습니다.",
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: item.name,
    ...(item.nameEn ? { alternateName: item.nameEn } : {}),
    ...(item.lat !== null && item.lng !== null
      ? { geo: { "@type": "GeoCoordinates", latitude: item.lat, longitude: item.lng } }
      : {}),
    ...(item.address ? { address: item.address } : {}),
    ...(item.website ? { url: item.website } : {}),
    ...(province ? { containedInPlace: { "@type": "AdministrativeArea", name: province.ko } } : {}),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "비자이토 트립", item: `${site.url}/ko/` },
      { "@type": "ListItem", position: 2, name: "여행 데이터 레이더", item: `${site.url}/ko/radar/` },
      ...(province
        ? [{ "@type": "ListItem", position: 3, name: province.ko, item: `${site.url}/ko/radar/${province.code}/` }]
        : []),
      { "@type": "ListItem", position: 4, name: item.name, item: `${site.url}${spotPath(item)}` },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return (
    <PageShell locale={lang} dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <div className="shell py-10 md:py-14">
        <RadarBreadcrumb
          trail={[
            { href: "/ko/", label: "비자이토 트립" },
            { href: "/ko/radar/", label: "여행 데이터 레이더" },
            ...(province ? [{ href: `/ko/radar/${province.code}/`, label: province.short }] : []),
            { label: item.name },
          ]}
        />

        {category && <p className="eyebrow mt-6">{category.ko}</p>}
        <h1 className="display mt-2 text-[30px] leading-[1.2] md:text-[42px]">{item.name}</h1>
        {item.nameEn && <p className="mt-1 text-[13px] text-muted">{item.nameEn}</p>}

        <p className="mt-4 max-w-3xl text-[13.5px] leading-relaxed text-muted">
          {[province?.ko, category?.ko, item.elevation !== null ? `해발 ${item.elevation.toLocaleString("ko-KR")}m` : "", item.address]
            .filter(Boolean)
            .join(" · ")}
          {". "}
          아래 좌표와 지도 링크로 위치를 바로 확인할 수 있습니다.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {maps.map((map) => (
            <a
              key={map.label}
              href={map.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-ink transition hover:border-gold hover:text-gold"
            >
              {map.label}에서 보기
            </a>
          ))}
        </div>

        <section className="mt-8 grid gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="text-[16px] font-bold text-ink">기본 정보</h2>
            <dl className="mt-2 border-t border-line">
              <FactRow label="분류">{category?.ko ?? item.category}</FactRow>
              {province && (
                <FactRow label="지역">
                  <Link href={`/ko/radar/${province.code}/`} className="text-gold hover:underline">
                    {province.ko}
                  </Link>
                </FactRow>
              )}
              {item.elevation !== null && (
                <FactRow label="해발">{item.elevation.toLocaleString("ko-KR")}m</FactRow>
              )}
              {(item.lat !== null || item.lng !== null) && <FactRow label="좌표">{formatCoord(item)}</FactRow>}
              {item.address && <FactRow label="주소">{item.address}</FactRow>}
              {item.tel && <FactRow label="전화">{item.tel}</FactRow>}
              {item.period && <FactRow label="기간">{item.period}</FactRow>}
              {item.venue && <FactRow label="공연장">{item.venue}</FactRow>}
              {item.genre && <FactRow label="장르">{item.genre}</FactRow>}
              {item.feature && <FactRow label="소개">{item.feature}</FactRow>}
              {item.website && (
                <FactRow label="홈페이지">
                  <a href={item.website} target="_blank" rel="noopener noreferrer" className="break-all text-gold hover:underline">
                    {item.website}
                  </a>
                </FactRow>
              )}
              <FactRow label="자료 출처">
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                  {item.source === "wikidata" ? "위키데이터 (CC0)" : item.source === "tourapi" ? "한국관광공사 TourAPI" : item.source === "gocamping" ? "고캠핑" : "KOPIS"}
                </a>
              </FactRow>
              <FactRow label="수집일">{formatDate(item.collectedAt)}</FactRow>
            </dl>

            <p className="mt-4 border-l-2 border-gold pl-3 text-[12px] leading-relaxed text-muted">
              이 페이지는 공개 데이터의 사실 항목(이름·좌표·해발·지역)만 정리한 것입니다. 운영 시간·요금·주차는
              바뀔 수 있으니 방문 전 지도나 원본 안내에서 확인하세요.
            </p>
          </div>

          <div>
            {nearbySame.length > 0 && (
              <section>
                <h2 className="text-[15px] font-bold text-ink">가까운 {category?.noun ?? "곳"}</h2>
                <ul className="mt-2">
                  {nearbySame.map(({ item: nearby, metres }) => (
                    <li key={nearby.id} className="flex items-baseline gap-2 border-b border-line/70 py-2 last:border-b-0">
                      {spotHref(nearby) ? (
                        <Link href={spotHref(nearby)!} className="text-[13.5px] font-semibold text-ink hover:text-gold">
                          {nearby.name}
                        </Link>
                      ) : (
                        <span className="text-[13.5px] font-semibold text-ink">{nearby.name}</span>
                      )}
                      <span className="ml-auto text-[11.5px] tabular-nums text-gold">
                        {metres < 1000 ? `${metres}m` : `${(metres / 1000).toFixed(1)}km`}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {nearbyOther.length > 0 && (
              <section className="mt-7">
                <h2 className="text-[15px] font-bold text-ink">주변 다른 곳</h2>
                <ul className="mt-2">
                  {nearbyOther.map(({ item: nearby, metres }) => (
                    <li key={nearby.id} className="flex items-baseline gap-2 border-b border-line/70 py-2 last:border-b-0">
                      {spotHref(nearby) ? (
                        <Link href={spotHref(nearby)!} className="text-[13.5px] font-semibold text-ink hover:text-gold">
                          {nearby.name}
                        </Link>
                      ) : (
                        <span className="text-[13.5px] font-semibold text-ink">{nearby.name}</span>
                      )}
                      <span className="text-[11px] text-muted">{categoryByCode.get(nearby.category)?.ko}</span>
                      <span className="ml-auto text-[11.5px] tabular-nums text-muted">
                        {metres < 1000 ? `${metres}m` : `${(metres / 1000).toFixed(1)}km`}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {province && (
              <section className="mt-7">
                <h2 className="text-[15px] font-bold text-ink">이 지역 더 보기</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Link
                    href={`/ko/radar/${province.code}/${item.category}/`}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-semibold text-ink hover:border-gold hover:text-gold"
                  >
                    {province.short} {category?.ko} {sameCategoryInProvince.length + 1}곳
                  </Link>
                  <Link
                    href={`/ko/radar/${province.code}/`}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-semibold text-ink hover:border-gold hover:text-gold"
                  >
                    {province.ko} 전체
                  </Link>
                </div>
              </section>
            )}
          </div>
        </section>

        {faq.length > 0 && (
          <section className="mt-10 border-t border-line pt-6">
            <h2 className="text-[16px] font-bold text-ink">자주 묻는 질문</h2>
            <dl className="mt-3 space-y-4">
              {faq.map((entry) => (
                <div key={entry.question}>
                  <dt className="text-[13.5px] font-semibold text-ink">{entry.question}</dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-muted">{entry.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {festivalsHere.length > 0 && (
          <section className="mt-8">
            <h2 className="text-[15px] font-bold text-ink">{province?.short}에서 열리는 축제</h2>
            <ul className="mt-2">
              {festivalsHere.slice(0, 5).map((festival) => (
                <li key={festival.id} className="flex flex-wrap items-baseline gap-2 border-b border-line/70 py-2 last:border-b-0">
                  <span className="text-[13.5px] font-semibold text-ink">{festival.name.ko}</span>
                  <span className="text-[11.5px] text-muted">
                    {festival.months.map((month) => `${month}월`).join("·")} · {festival.place.ko}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <RadarFooterNote />
      </div>
    </PageShell>
  );
}
