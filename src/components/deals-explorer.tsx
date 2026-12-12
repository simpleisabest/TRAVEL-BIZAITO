"use client";

import { useMemo, useState } from "react";
import type { Country } from "@/data/countries";
import type { Deal, DealCategory } from "@/data/deals";
import { dealCopyText } from "@/data/deals";
import type { Dictionary, Locale } from "@/i18n";
import { CopyButton } from "@/components/copy-button";
import { dealUrl } from "@/lib/affiliate";

const CATEGORIES: (DealCategory | "all")[] = [
  "all",
  "flight",
  "stay",
  "activity",
  "esim",
  "car",
  "transfer",
  "luggage",
  "compensation",
];

export function DealsExplorer({
  locale,
  dict,
  deals,
  countries,
}: {
  locale: Locale;
  dict: Dictionary;
  deals: readonly Deal[];
  countries: readonly Country[];
}) {
  const [category, setCategory] = useState<DealCategory | "all">("all");
  const [country, setCountry] = useState<string>("all");

  const rows = useMemo(
    () =>
      deals.filter((deal) => {
        const catOk = category === "all" || deal.category === category;
        const countryOk = country === "all" || deal.countries === "all" || deal.countries.includes(country as never);
        return catOk && countryOk;
      }),
    [deals, category, country],
  );

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[210px_1fr] md:gap-12">
      <aside className="md:sticky md:top-24 md:self-start">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">{dict.deals.filterCategory}</p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 md:block md:space-y-1.5">
          {CATEGORIES.map((key) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => setCategory(key)}
                className={`text-[13px] font-bold transition ${
                  category === key ? "text-ink underline decoration-gold decoration-2 underline-offset-4" : "text-muted hover:text-ink"
                }`}
              >
                {key === "all" ? dict.deals.all : dict.deals.categories[key]}
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">{dict.deals.filterCountry}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          <li>
            <button
              type="button"
              onClick={() => setCountry("all")}
              className={`border px-2 py-1 text-[12px] font-semibold ${
                country === "all" ? "border-gold bg-gold-soft" : "border-line text-muted hover:text-ink"
              }`}
            >
              {dict.deals.all}
            </button>
          </li>
          {countries.map((c) => (
            <li key={c.code}>
              <button
                type="button"
                onClick={() => setCountry(c.code)}
                className={`border px-2 py-1 text-[12px] font-semibold ${
                  country === c.code ? "border-gold bg-gold-soft" : "border-line text-muted hover:text-ink"
                }`}
              >
                {c.flag} {c.name[locale]}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div>
        <div className="flex flex-col gap-1 border-b border-line pb-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] font-bold text-muted">
            {rows.length}
            {locale === "ko" ? "건" : " offers"}
          </p>
          <p className="text-[11.5px] text-muted">{dict.deals.priceNote}</p>
        </div>

        {rows.length === 0 ? (
          <p className="py-10 text-[13.5px] text-muted">{dict.deals.empty}</p>
        ) : (
          <ul className="divide-y divide-line">
            {rows.map((deal) => (
              <li key={deal.id} className="grid gap-3 py-6 md:grid-cols-[1fr_220px] md:gap-8">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tag">{dict.deals.categories[deal.category]}</span>
                    <span className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-gold">{deal.partner[locale]}</span>
                    <span className="text-[11px] text-muted">
                      {dict.deals.verified} {deal.verifiedAt}
                    </span>
                  </div>
                  <h2 className="mt-2 text-[17px] font-extrabold leading-snug tracking-[-0.02em]">{deal.title[locale]}</h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{deal.benefit[locale]}</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">
                    <span className="font-bold text-ink/80">{dict.deals.condition}</span> {deal.terms[locale]}
                  </p>
                  <p className="mt-2 text-[12px]">
                    <span className="font-bold text-ink/80">{dict.deals.code}</span>{" "}
                    {deal.code ? (
                      <span className="font-mono">{deal.code}</span>
                    ) : (
                      <span className="text-muted">{locale === "ko" ? "제휴처 발급 후 자동 반영" : "issued by the partner"}</span>
                    )}
                  </p>
                </div>

                <div className="flex flex-col gap-2 md:items-stretch">
                  <a href={dealUrl(deal)} target="_blank" rel="noopener noreferrer sponsored" className="btn btn-gold w-full !text-[13px]">
                    {dict.deals.open}
                  </a>
                  <CopyButton
                    text={dealCopyText(deal, locale)}
                    label={`${dict.deals.memoTitle} ${dict.deals.copy}`}
                    copiedLabel={dict.deals.copied}
                    className="btn btn-line w-full !text-[13px]"
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
