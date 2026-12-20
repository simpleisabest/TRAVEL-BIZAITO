"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ExpoMonth, ExpoVenueCode } from "@/data/expo-guides";

export type ExpoCardItem = {
  slug: string;
  name: string;
  nameEn: string;
  venueCode: ExpoVenueCode;
  venueShort: string;
  venue: string;
  region: string;
  month: ExpoMonth;
  monthKo: string;
  category: string;
  hall: string;
  dates2027: string;
  datesShort: string;
  datesConfirmed: boolean;
  cover: string;
  tagline: string;
};

export type ExpoVenueOption = { code: ExpoVenueCode; label: string; region: string };

/**
 * 전시회 목록 필터 — 전시장(지역) 탭 · 월 탭 · 검색.
 * 첫 렌더는 전체 목록이 그대로 HTML에 들어간다(검색엔진·자바스크립트 꺼짐 대비).
 */
export function ExpoFilter({
  items,
  venues,
}: {
  items: ExpoCardItem[];
  venues: ExpoVenueOption[];
}) {
  const [venue, setVenue] = useState<"all" | ExpoVenueCode>("all");
  const [month, setMonth] = useState<"all" | ExpoMonth>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (venue !== "all" && item.venueCode !== venue) return false;
      if (month !== "all" && item.month !== month) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.venueShort.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q)
      );
    });
  }, [items, venue, month, query]);

  const monthTabs: { code: "all" | ExpoMonth; label: string }[] = [
    { code: "all", label: "전체" },
    { code: 1, label: "1월" },
    { code: 2, label: "2월" },
    { code: 3, label: "3월" },
  ];

  return (
    <div className="mt-7">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="전시장 선택">
          <button
            type="button"
            aria-pressed={venue === "all"}
            onClick={() => setVenue("all")}
            className={`min-h-[40px] rounded-full border px-3.5 text-[13px] font-extrabold transition ${
              venue === "all"
                ? "border-gold bg-gold-soft text-ink"
                : "border-line bg-surface text-muted hover:border-gold hover:text-ink"
            }`}
          >
            전체 전시장
            <span className="ml-1 text-[11px] font-bold opacity-70">{items.length}</span>
          </button>
          {venues.map((option) => {
            const active = venue === option.code;
            const count = items.filter((item) => item.venueCode === option.code).length;
            return (
              <button
                key={option.code}
                type="button"
                aria-pressed={active}
                onClick={() => setVenue(option.code)}
                className={`min-h-[40px] rounded-full border px-3.5 text-[13px] font-extrabold transition ${
                  active
                    ? "border-gold bg-gold-soft text-ink"
                    : "border-line bg-surface text-muted hover:border-gold hover:text-ink"
                }`}
              >
                {option.label}
                <span className="ml-1 text-[11px] font-bold opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="개최 월 선택">
            {monthTabs.map((tab) => {
              const active = month === tab.code;
              const count =
                tab.code === "all"
                  ? items.length
                  : items.filter((item) => item.month === tab.code).length;
              return (
                <button
                  key={String(tab.code)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMonth(tab.code)}
                  className={`min-h-[40px] rounded-full border px-3.5 text-[13px] font-extrabold transition ${
                    active
                      ? "border-gold bg-gold-soft text-ink"
                      : "border-line bg-surface text-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {tab.label}
                  <span className="ml-1 text-[11px] font-bold opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
          <label className="block w-full sm:w-[300px]">
            <span className="sr-only">전시회 검색</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="전시회·전시장·분야 검색 (예: 호텔, 뷰티)"
              className="field !rounded-full !px-4"
            />
          </label>
        </div>
      </div>

      <p className="mt-4 text-[12.5px] font-bold text-muted" aria-live="polite">
        {filtered.length}곳의 전시회
      </p>

      {filtered.length === 0 ? (
        <p className="mt-4 rounded-[8px] border border-line bg-surface p-6 text-center text-[14px] text-muted">
          조건에 맞는 전시회가 없습니다. 다른 전시장·월을 고르거나 검색어를 바꿔 보세요.
        </p>
      ) : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li key={item.slug} className="min-w-0">
              <Link
                href={`/expos/${item.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface transition hover:border-gold hover:shadow-[var(--shadow-lift)]"
              >
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.cover}
                    alt={`${item.venueShort} 전시장 전경`}
                    width={600}
                    height={338}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/9] w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-paper/95 px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-sm">
                    {item.monthKo} · {item.category}
                  </span>
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-extrabold text-paper">
                    {item.venueShort} · {item.region}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="text-[16.5px] font-extrabold leading-snug text-ink group-hover:text-gold">{item.name}</h3>
                  <p className="mt-0.5 break-words text-[11.5px] font-semibold text-muted">{item.nameEn}</p>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink/85">{item.tagline}</p>
                  <p className="mt-auto pt-3 text-[12px] font-bold leading-relaxed text-muted">
                    {item.datesConfirmed ? (
                      <span className="text-gold">{item.dates2027.replace(/^2027년\s*/, "")}</span>
                    ) : (
                      <span>{item.dates2027}</span>
                    )}
                    <span className="mt-0.5 block break-words">{item.hall}</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
