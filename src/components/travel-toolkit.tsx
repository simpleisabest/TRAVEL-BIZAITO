import Link from "next/link";
import { dealById } from "@/data/deals";
import { toolkitGroups } from "@/data/toolkit";
import { dealUrl } from "@/lib/affiliate";
import { site } from "@/config/site";
import type { Dictionary, Locale } from "@/i18n";

/**
 * 트래블 툴킷 — 항공권·eSIM·공항 픽업·렌터카·입장권·짐 보관·지연 보상을
 * 준비 항목별 카드로 묶은 비교 섹션. 모든 링크는 Travelpayouts 추적 링크이며
 * `rel="sponsored nofollow noopener"` 와 제휴 고지문을 함께 단다.
 */
export function TravelToolkit({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.toolkit;
  const groups = toolkitGroups
    .map((group) => ({
      key: group.key,
      deals: group.dealIds.map((id) => dealById(id)).filter((deal) => deal !== undefined),
    }))
    .filter((group) => group.deals.length > 0);

  return (
    <section id="toolkit" className="rule scroll-mt-20">
      <div className="shell py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 max-w-2xl">
            <p className="eyebrow">{t.step}</p>
            <h2 className="display mt-2 text-[24px] md:text-[34px]">{t.title}</h2>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{t.subtitle}</p>
          </div>
          <Link href={`/${locale}/deals/`} className="shrink-0 text-[13px] font-bold text-gold hover:underline">
            {t.all} →
          </Link>
        </div>

        <div className="mt-6 grid gap-3 md:mt-7 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {groups.map(({ key, deals }) => (
            <article key={key} className="panel flex min-w-0 flex-col p-4 md:p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[15.5px] font-extrabold tracking-[-0.01em]">{t.groups[key]}</h3>
                <span className="shrink-0 text-[11px] font-bold text-muted">
                  {t.count.replace("{n}", String(deals.length))}
                </span>
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-muted">{t.hints[key]}</p>
              <ul className="mt-2 flex-1">
                {deals.map((deal) => (
                  <li key={deal.id} className="border-t border-line first:border-t-0">
                    <a
                      href={dealUrl(deal)}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      className="group flex min-w-0 items-start justify-between gap-3 py-2.5"
                    >
                      <span className="min-w-0">
                        <span className="block break-keep text-[13.5px] font-bold leading-snug group-hover:text-gold">
                          {deal.partner[locale]}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-[11.5px] leading-snug text-muted">
                          {deal.title[locale]}
                        </span>
                      </span>
                      <span className="mt-0.5 shrink-0 text-[12px] text-gold" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-4 max-w-3xl text-[11.5px] leading-relaxed text-muted">{t.note}</p>
        <p className="mt-1.5 max-w-3xl text-[11.5px] leading-relaxed text-muted">{site.affiliateNote[locale]}</p>
      </div>
    </section>
  );
}
