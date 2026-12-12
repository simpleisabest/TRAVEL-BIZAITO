import { PageShell } from "@/components/page-shell";
import { Hero } from "@/components/hero";
import { PlanExperience } from "@/components/plan-experience";
import { TravelToolkit } from "@/components/travel-toolkit";
import {
  BlogFeed,
  CountryGrid,
  DealsFeed,
  DestinationFeed,
  Faq,
  FestivalStrip,
  SectionHead,
  SponsorSlot,
} from "@/components/sections";
import { countries } from "@/data/countries";
import { deals } from "@/data/deals";
import { festivals } from "@/data/festivals";
import { posts } from "@/data/posts";
import { campsites, trails } from "@/data/camping";
import type { Dictionary, Locale } from "@/i18n";

/** 홈 — 히어로 → 조건 입력 → 경비 도넛 → 추천 여행지 → 일정 → 예약 → 체크리스트 → 가이드 → 축제 → 블로그 → FAQ */
export function HomePage({ locale, dict, month }: { locale: Locale; dict: Dictionary; month: number }) {
  const featured = deals.filter((deal) =>
    ["booking-stay", "aviasales-flight", "klook-japan", "agoda-stay", "airalo-esim", "myrealtrip-activity"].includes(deal.id),
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell locale={locale} dict={dict} variant="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Hero
        locale={locale}
        dict={dict}
        stats={{ countries: countries.length, deals: deals.length, festivals: festivals.length + campsites.length + trails.length }}
      />

      <PlanExperience locale={locale} dict={dict} countries={countries} deals={deals} month={month} />

      {/* 나라별 가이드 — 2열 포토 카드 그리드 */}
      <section className="rule">
        <div className="shell py-10 md:py-16">
          <SectionHead
            eyebrow={dict.guides.step}
            title={dict.guides.title}
            desc={dict.guides.subtitle}
            href={`/${locale}/guides/`}
            hrefLabel={locale === "ko" ? "11개국 전체 보기" : "All eleven"}
          />
          <CountryGrid locale={locale} countries={countries} />
        </div>
      </section>

      {/* 이번 달 가기 좋은 곳 — 가로 스크롤 */}
      <section className="rule bg-surface-2/40">
        <div className="shell py-10 md:py-14">
          <SectionHead
            eyebrow={locale === "ko" ? "이번 달" : "This month"}
            title={locale === "ko" ? "지금 가기 좋은 곳" : "Good right now"}
            desc={
              locale === "ko"
                ? "최적 시기가 겹치는 나라를 앞에 두었습니다. 카드를 누르면 그 나라 가이드로 이동합니다."
                : "Countries whose best season includes this month come first."
            }
            href={`/${locale}/guides/`}
            hrefLabel={dict.guides.open}
          />
          <DestinationFeed locale={locale} dict={dict} countries={countries} month={month} />
        </div>
      </section>

      {/* 할인·제휴 피드 */}
      <section className="rule">
        <div className="shell py-10 md:py-14">
          <SectionHead
            eyebrow={dict.deals.step}
            title={dict.deals.title}
            desc={dict.deals.subtitle}
            href={`/${locale}/deals/`}
            hrefLabel={locale === "ko" ? "할인·제휴 전체" : "All offers"}
          />
          <DealsFeed locale={locale} dict={dict} deals={featured} />
          <p className="mt-4 max-w-3xl text-[11.5px] leading-relaxed text-muted">{dict.deals.priceNote}</p>
        </div>
      </section>

      {/* 여행 준비물 — 항공·eSIM·공항 픽업·렌터카·입장권·짐 보관·지연 보상 */}
      <TravelToolkit locale={locale} dict={dict} />

      {/* 축제·캠핑 스트립 */}
      <section className="rule">
        <div className="shell grid gap-8 py-10 md:grid-cols-[1.15fr_1fr] md:py-14">
          <div>
            <SectionHead
              eyebrow={dict.events.step}
              title={locale === "ko" ? "다가오는 축제" : "Coming up"}
              desc={dict.events.note}
            />
            <FestivalStrip locale={locale} festivals={festivals} month={month} />
          </div>
          <div className="md:pl-8">
            <p className="eyebrow">{dict.events.campingTab}</p>
            <h2 className="display mt-2 text-[24px] md:text-[28px]">
              {locale === "ko" ? "캠핑장·등산로" : "Campsites and trails"}
            </h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {campsites.slice(0, 3).map((site) => (
                <li key={site.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[14px] font-bold">{site.name[locale]}</span>
                  <span className="text-[12px] text-muted">{site.region[locale]}</span>
                </li>
              ))}
              {trails.slice(0, 2).map((trail) => (
                <li key={trail.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[14px] font-bold">{trail.name[locale]}</span>
                  <span className="text-[12px] text-muted">{trail.course[locale].split("(")[0]}</span>
                </li>
              ))}
            </ul>
            <a href={`/${locale}/events/`} className="btn btn-line mt-5 w-full">
              {dict.events.title} →
            </a>
          </div>
        </div>
      </section>

      {/* 블로그 */}
      <section className="rule">
        <div className="shell py-10 md:py-14">
          <SectionHead
            eyebrow={dict.blog.step}
            title={dict.blog.title}
            desc={dict.blog.subtitle}
            href="/blog/"
            hrefLabel={locale === "ko" ? "글 전체" : "All posts"}
          />
          <BlogFeed locale={locale} dict={dict} posts={posts} />
        </div>
      </section>

      <SponsorSlot dict={dict} />

      {/* FAQ */}
      <section className="shell py-10 md:py-14">
        <SectionHead eyebrow={locale === "ko" ? "FAQ" : "FAQ"} title={dict.faq.title} />
        <Faq dict={dict} />
      </section>
    </PageShell>
  );
}
