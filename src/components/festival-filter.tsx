"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { FestivalSeason } from "@/data/festival-guides";

export type FestivalCardItem = {
  slug: string;
  name: string;
  nameEn: string;
  region: string;
  season: FestivalSeason;
  seasonKo: string;
  months: string;
  dates2027: string;
  datesConfirmed: boolean;
  lastKnownDates: string;
  cover: string;
  tagline: string;
};

const TABS: { code: "all" | FestivalSeason; label: string }[] = [
  { code: "all", label: "전체" },
  { code: "spring", label: "봄" },
  { code: "summer", label: "여름" },
  { code: "autumn", label: "가을" },
  { code: "winter", label: "겨울" },
];

/**
 * 축제 목록 필터 — 계절 탭과 이름·지역 검색.
 * 첫 렌더는 전체 목록이 그대로 HTML에 들어간다(검색엔진·자바스크립트 꺼짐 대비).
 */
export function FestivalFilter({ items }: { items: FestivalCardItem[] }) {
  const [season, setSeason] = useState<"all" | FestivalSeason>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (season !== "all" && item.season !== season) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q)
      );
    });
  }, [items, season, query]);

  return (
    <div className="mt-7">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="계절 선택">
          {TABS.map((tab) => {
            const active = season === tab.code;
            const count =
              tab.code === "all" ? items.length : items.filter((item) => item.season === tab.code).length;
            return (
              <button
                key={tab.code}
                type="button"
                aria-pressed={active}
                onClick={() => setSeason(tab.code)}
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
        <label className="block w-full md:w-[260px]">
          <span className="sr-only">축제 검색</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="축제 이름·지역 검색 (예: 진해, 벚꽃)"
            className="field !rounded-full !px-4"
          />
        </label>
      </div>

      <p className="mt-4 text-[12.5px] font-bold text-muted" aria-live="polite">
        {filtered.length}곳의 축제
      </p>

      {filtered.length === 0 ? (
        <p className="mt-4 rounded-[8px] border border-line bg-surface p-6 text-center text-[14px] text-muted">
          조건에 맞는 축제가 없습니다. 다른 계절을 고르거나 검색어를 바꿔 보세요.
        </p>
      ) : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li key={item.slug} className="min-w-0">
              <Link
                href={`/festivals/${item.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface transition hover:border-gold hover:shadow-[var(--shadow-lift)]"
              >
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.cover}
                    alt={`${item.name} 대표 사진`}
                    width={600}
                    height={338}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/9] w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-paper/95 px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-sm">
                    {item.seasonKo} · {item.region}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="text-[17px] font-extrabold leading-snug text-ink group-hover:text-gold">{item.name}</h3>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-muted">{item.nameEn}</p>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink/85">{item.tagline}</p>
                  <p className="mt-auto pt-3 text-[12px] font-bold leading-relaxed text-muted">
                    {item.datesConfirmed ? (
                      <span className="text-gold">2027 일정 · {item.dates2027}</span>
                    ) : (
                      <>
                        <span>{item.months}</span>
                        <span className="mt-0.5 block">2027년 일정 미발표</span>
                      </>
                    )}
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
