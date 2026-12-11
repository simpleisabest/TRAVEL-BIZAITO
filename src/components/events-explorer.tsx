"use client";

import { useMemo, useState } from "react";
import type { Campsite, Trail } from "@/data/camping";
import type { Festival } from "@/data/festivals";
import type { Dictionary, Locale } from "@/i18n";
import { monthLabel } from "@/lib/format";

type Tab = "festival" | "camping" | "hiking";

export function EventsExplorer({
  locale,
  dict,
  festivals,
  campsites,
  trails,
}: {
  locale: Locale;
  dict: Dictionary;
  festivals: readonly Festival[];
  campsites: readonly Campsite[];
  trails: readonly Trail[];
}) {
  const [tab, setTab] = useState<Tab>("festival");
  const [month, setMonth] = useState<number | "all">("all");

  const festivalRows = useMemo(
    () => (month === "all" ? festivals : festivals.filter((f) => f.months.includes(month))),
    [festivals, month],
  );

  const tabs: { key: Tab; label: string }[] = [
    { key: "festival", label: dict.events.festivalTab },
    { key: "camping", label: dict.events.campingTab },
    { key: "hiking", label: dict.events.hikingTab },
  ];

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
        <div className="flex gap-5">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`text-[14px] font-extrabold transition ${
                tab === item.key ? "text-ink underline decoration-gold decoration-2 underline-offset-4" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "festival" && (
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setMonth("all")}
              className={`border px-2 py-1 text-[11.5px] font-bold ${
                month === "all" ? "border-gold bg-gold-soft text-ink" : "border-line text-muted"
              }`}
            >
              {dict.events.allMonths}
            </button>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonth(m)}
                className={`border px-2 py-1 text-[11.5px] font-bold ${
                  month === m ? "border-gold bg-gold-soft text-ink" : "border-line text-muted hover:text-ink"
                }`}
              >
                {monthLabel(m, locale)}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "festival" && (
        <>
          {festivalRows.length === 0 ? (
            <p className="py-10 text-[13.5px] text-muted">{dict.events.empty}</p>
          ) : (
            <ul className="divide-y divide-line">
              {festivalRows.map((festival) => (
                <li key={festival.id} className="grid gap-2 py-4 md:grid-cols-[110px_1fr_auto] md:items-baseline md:gap-6">
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-gold">
                    {festival.months.map((m) => monthLabel(m, locale)).join(" · ")}
                  </span>
                  <div>
                    <p className="text-[15.5px] font-extrabold">{festival.name[locale]}</p>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      {festival.place[locale]} · {festival.period[locale]}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{festival.note[locale]}</p>
                  </div>
                  <a
                    href={festival.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-bold text-sea hover:underline"
                  >
                    {locale === "ko" ? "주최 측 안내" : "Organiser"} →
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-[11.5px] text-muted">{dict.events.note}</p>
        </>
      )}

      {tab === "camping" && (
        <>
          <ul className="divide-y divide-line">
            {campsites.map((site) => (
              <li key={site.id} className="grid gap-2 py-4 md:grid-cols-[1fr_260px] md:gap-8">
                <div>
                  <p className="text-[15.5px] font-extrabold">{site.name[locale]}</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    {site.region[locale]} · {site.type[locale]}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{site.note[locale]}</p>
                </div>
                <div className="text-[12px] text-muted">
                  <p className="font-bold text-ink/80">{dict.events.facilities}</p>
                  <p className="mt-0.5">{site.facilities[locale]}</p>
                  <a href={site.url} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block font-bold text-sea hover:underline">
                    {dict.events.searchCamping} →
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11.5px] text-muted">{dict.events.campingNote}</p>
        </>
      )}

      {tab === "hiking" && (
        <>
          <ul className="divide-y divide-line">
            {trails.map((trail) => (
              <li key={trail.id} className="grid gap-2 py-4 md:grid-cols-[1fr_260px] md:gap-8">
                <div>
                  <p className="text-[15.5px] font-extrabold">{trail.name[locale]}</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{trail.region[locale]}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{trail.note[locale]}</p>
                </div>
                <div className="text-[12px] text-muted">
                  <p className="font-bold text-ink/80">{locale === "ko" ? "코스" : "Route"}</p>
                  <p className="mt-0.5 leading-relaxed">{trail.course[locale]}</p>
                  <a href={trail.url} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block font-bold text-sea hover:underline">
                    {locale === "ko" ? "국립공원공단" : "Korea National Park"} →
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11.5px] text-muted">{dict.events.hikingNote}</p>
        </>
      )}
    </div>
  );
}
