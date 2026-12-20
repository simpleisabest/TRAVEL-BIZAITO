"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PlaceHubCopy } from "@/data/place-categories";
import type { PlaceCategory } from "@/data/place-guide";

export type PlaceCardItem = {
  slug: string;
  name: string;
  nameEn: string;
  region: string;
  regionGroup: string;
  typeLabel: string;
  typeGroup: string;
  tagline: string;
  cover: string;
  address: string;
  hours: string;
};

/**
 * 핫플 목록 필터 — 지역 탭 · 유형 탭 · 검색.
 * 첫 렌더는 전체 목록이 그대로 HTML에 들어간다(검색엔진·자바스크립트 꺼짐 대비).
 */
export function PlaceFilter({
  category,
  items,
  regions,
  typeGroups,
  copy,
}: {
  category: PlaceCategory;
  items: PlaceCardItem[];
  regions: string[];
  typeGroups: string[];
  copy: PlaceHubCopy;
}) {
  const [region, setRegion] = useState<"all" | string>("all");
  const [type, setType] = useState<"all" | string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (region !== "all" && item.regionGroup !== region) return false;
      if (typeGroups.length > 0 && type !== "all" && item.typeGroup !== type) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.regionGroup.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q)
      );
    });
  }, [items, region, type, typeGroups.length, query]);

  const chip = (active: boolean) =>
    `min-h-[40px] rounded-full border px-3.5 text-[13px] font-extrabold transition ${
      active
        ? "border-gold bg-gold-soft text-ink"
        : "border-line bg-surface text-muted hover:border-gold hover:text-ink"
    }`;

  return (
    <div className="mt-7">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={copy.filterRegionAria}>
          <button type="button" aria-pressed={region === "all"} onClick={() => setRegion("all")} className={chip(region === "all")}>
            {copy.filterAllRegion}
            <span className="ml-1 text-[11px] font-bold opacity-70">{items.length}</span>
          </button>
          {regions.map((option) => {
            const active = region === option;
            const count = items.filter((item) => item.regionGroup === option).length;
            return (
              <button key={option} type="button" aria-pressed={active} onClick={() => setRegion(option)} className={chip(active)}>
                {option}
                <span className="ml-1 text-[11px] font-bold opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {typeGroups.length > 0 ? (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={copy.filterTypeAria}>
              <button type="button" aria-pressed={type === "all"} onClick={() => setType("all")} className={chip(type === "all")}>
                {copy.filterAllType}
                <span className="ml-1 text-[11px] font-bold opacity-70">{items.length}</span>
              </button>
              {typeGroups.map((option) => {
                const active = type === option;
                const count = items.filter((item) => item.typeGroup === option).length;
                return (
                  <button key={option} type="button" aria-pressed={active} onClick={() => setType(option)} className={chip(active)}>
                    {option}
                    <span className="ml-1 text-[11px] font-bold opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span />
          )}
          <label className="block w-full sm:w-[300px]">
            <span className="sr-only">{copy.searchAria}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              className="field !rounded-full !px-4"
            />
          </label>
        </div>
      </div>

      <p className="mt-4 text-[12.5px] font-bold text-muted" aria-live="polite">
        {filtered.length}
        {copy.countSuffix}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-4 rounded-[8px] border border-line bg-surface p-6 text-center text-[14px] text-muted">
          {copy.emptyText}
        </p>
      ) : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li key={item.slug} className="min-w-0">
              <Link
                href={`/${category}/${item.slug}/`}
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
                    {item.typeLabel}
                  </span>
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-extrabold text-paper">
                    {item.region}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="text-[16.5px] font-extrabold leading-snug text-ink group-hover:text-gold">{item.name}</h3>
                  <p className="mt-0.5 break-words text-[11.5px] font-semibold text-muted">{item.nameEn}</p>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink/85">{item.tagline}</p>
                  <p className="mt-auto pt-3 text-[12px] font-bold leading-relaxed text-muted">
                    <span className="mt-0.5 block break-words">{item.address}</span>
                    <span className="mt-0.5 block break-words text-gold">{item.hours}</span>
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
