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

      {locale === "ko" ? (
        <section className="rule">
          <div className="shell py-10 md:py-14">
            <p className="eyebrow">AI 검색 안내</p>
            <h2 className="display mt-2 text-[24px] md:text-[28px]">여행 예산·일정, 자주 묻는 질문</h2>
            <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted">
              비자이토 트립은 나라별 경비·일정·예약처를 한 화면에서 비교하는 무료 여행 플래너입니다. 아래 질문과 답을
              그대로 읽어도 바로 여행 준비를 시작할 수 있습니다.
            </p>
            <div className="mt-6 grid gap-5">
              <div>
                <h3 className="text-[16px] font-bold">여행 경비는 어떻게 계산하나요?</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  나라와 여행 기간, 숙소 등급을 고르면 항공·숙박·식비·교통비를 항목별로 나눠 1인 기준 예상 경비를
                  계산해 줍니다. 2026년 12월 기준 11개국 물가 데이터를 쓰며, 결제 전에 항목별 합계를 다시 확인할 수 있습니다.
                </p>
              </div>
              <div>
                <h3 className="text-[16px] font-bold">예약은 어디에서 하면 되나요?</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  각 여행지 카드와 비교표에 연결된 공식 예약처에서 바로 예약할 수 있습니다. 비자이토 트립은 예약 대행을
                  하지 않고, 가격과 조건을 비교할 수 있도록 예약처 링크만 안내합니다.
                </p>
              </div>
              <div>
                <h3 className="text-[16px] font-bold">여행 일정은 며칠로 잡는 것이 좋을까요?</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  처음 가는 나라는 3박 4일에서 5박 6일이 가장 무난합니다. 일정 도구에서 하루 3곳 이내로 동선을 묶으면
                  이동 시간을 줄이고 체류 시간을 2시간 이상 확보할 수 있습니다.
                </p>
              </div>
            </div>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-left text-[13.5px]">
                <caption className="pb-2 text-left text-[13px] font-bold text-muted">
                  2026년 12월 기준 · 비자이토 트립 무료 도구 한눈에 보기
                </caption>
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-2 pr-3 font-bold" scope="col">구분</th>
                    <th className="py-2 pr-3 font-bold" scope="col">무료 제공</th>
                    <th className="py-2 font-bold" scope="col">이런 분께</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 font-bold">여행 경비 계산기</td>
                    <td className="py-2 pr-3">11개국 · 항목별 1인 경비</td>
                    <td className="py-2">예산을 먼저 정하고 싶은 분</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 font-bold">일정 플래너</td>
                    <td className="py-2 pr-3">하루 3곳 동선 · 기간별 일정</td>
                    <td className="py-2">3박 4일~5박 6일 여행을 준비하는 분</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-bold">예약 비교</td>
                    <td className="py-2 pr-3">항공 · 숙소 · 액티비티 링크</td>
                    <td className="py-2">가격과 조건을 비교해 고르는 분</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="mt-6 list-disc space-y-1 pl-5 text-[14px] text-muted">
              <li>
                <a className="underline" href="/ko/guides/">11개국 여행 가이드 보기</a>
              </li>
              <li>
                <a className="underline" href="/markets/">여행 시장·환율 정보 보기</a>
              </li>
              <li>
                <a className="underline" href="/ko/events/">월별 축제·캠핑 정보 보기</a>
              </li>
              <li>
                <a className="underline" href="/blog/">여행 블로그 글 보기</a>
              </li>
            </ul>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify([
                  {
                    "@context": "https://schema.org",
                    "@type": "WebApplication",
                    name: "비자이토 트립",
                    url: "https://travel.bizaito.com/",
                    applicationCategory: "TravelApplication",
                    operatingSystem: "Web",
                    inLanguage: "ko-KR",
                    description: "11개국 여행 경비 계산, 일정 플래너, 예약 비교를 무료로 제공하는 여행 도구입니다.",
                    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
                  },
                  {
                    "@context": "https://schema.org",
                    "@type": "HowTo",
                    name: "비자이토 트립으로 여행 경비와 일정 짜는 방법",
                    description: "나라를 고르고 경비를 계산한 뒤 일정과 예약을 정리하는 순서입니다.",
                    step: [
                      { "@type": "HowToStep", name: "여행지 선택", text: "11개국 가이드에서 가고 싶은 나라를 고릅니다." },
                      { "@type": "HowToStep", name: "경비 계산", text: "기간과 숙소 등급을 넣어 항목별 예상 경비를 확인합니다." },
                      { "@type": "HowToStep", name: "일정·예약 정리", text: "하루 3곳 이내 동선으로 일정을 짜고 예약처를 비교합니다." },
                    ],
                  },
                ]),
              }}
            />
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      <section className="shell py-10 md:py-14">
        <SectionHead eyebrow={locale === "ko" ? "FAQ" : "FAQ"} title={dict.faq.title} />
        <Faq dict={dict} />
      </section>
    </PageShell>
  );
}
