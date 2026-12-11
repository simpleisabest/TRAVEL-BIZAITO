"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Country, Region } from "@/data/countries";
import type { Dictionary, Locale } from "@/i18n";
import { formatKrwShort, monthLabel } from "@/lib/format";
import { planBudget } from "@/lib/trip-engine";

const REGIONS: (Region | "all")[] = ["all", "asia", "americas", "europe", "oceania"];

export function GuideIndex({
  locale,
  dict,
  countries,
}: {
  locale: Locale;
  dict: Dictionary;
  countries: readonly Country[];
}) {
  const [region, setRegion] = useState<Region | "all">("all");

  const rows = useMemo(
    () => (region === "all" ? countries : countries.filter((c) => c.region === region)),
    [countries, region],
  );

  return (
    <>
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-3">
        {REGIONS.map((key) => {
          const active = region === key;
          const label =
            key === "all"
              ? dict.guides.all
              : key === "asia"
                ? dict.guides.asia
                : key === "europe"
                  ? dict.guides.europe
                  : key === "americas"
                    ? dict.guides.americas
                    : dict.guides.oceania;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setRegion(key)}
              className={`text-[13px] font-bold transition ${
                active ? "text-ink underline decoration-gold decoration-2 underline-offset-4" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {rows.length === 0 ? (
        <p className="py-10 text-[13.5px] text-muted">{dict.guides.filterEmpty}</p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {rows.map((country) => {
            const est = planBudget({
              origin: "kr",
              dest: country.code,
              days: 4,
              party: 1,
              style: "balanced",
              themes: [],
            });
            return (
              <li key={country.code}>
                <Link href={`/${locale}/${country.code}/`} className="group block">
                  <div className="photo photo-zoom aspect-[4/3] w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={country.photos[0]}
                      alt={`${country.name[locale]} — ${country.capital[locale]}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute left-2 top-2 bg-black/55 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur">
                      {country.iso}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-[16px] font-extrabold tracking-[-0.02em] group-hover:text-gold">
                    {country.name[locale]}
                  </h2>
                  <p className="mt-0.5 line-clamp-1 text-[12px] text-muted">{country.tagline[locale]}</p>
                  <dl className="mt-2 space-y-0.5 text-[11.5px] text-muted">
                    <div className="flex gap-2">
                      <dt className="shrink-0 font-bold text-ink/70">{dict.guides.bestSeason}</dt>
                      <dd>{country.bestMonths.map((m) => monthLabel(m, locale)).join(" · ")}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="shrink-0 font-bold text-ink/70">{dict.guides.fromBudget}</dt>
                      <dd>{formatKrwShort(est.perPerson, locale)}</dd>
                    </div>
                  </dl>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
