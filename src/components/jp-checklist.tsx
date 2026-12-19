"use client";

import { useMemo } from "react";
import type { Locale } from "@/i18n";
import { writeKey, useStoredJson } from "@/lib/storage";
import { toPlainText } from "@/lib/trip-engine";
import {
  jpChecklistBase,
  jpChecklistExtra,
  jpChecklistOptionGroups,
  type JpChecklistItem,
  type JpChecklistTag,
} from "@/data/japan";
import { CopyButton } from "@/components/copy-button";

const KEY = "jp-checklist-v1";

type Saved = {
  who?: string;
  season?: string;
  interests?: string[];
  drive?: boolean;
  pet?: boolean;
  long?: boolean;
  checked?: Record<string, boolean>;
};

type ChecklistState = {
  who: string;
  season: string;
  interests: string[];
  drive: boolean;
  pet: boolean;
  long: boolean;
  checked: Record<string, boolean>;
};

export function JpChecklist({ locale }: { locale: Locale }) {
  const saved = useStoredJson<Saved>(KEY);
  const state: ChecklistState = useMemo(
    () => ({
      who: typeof saved?.who === "string" ? saved.who : "",
      season: typeof saved?.season === "string" ? saved.season : "",
      interests: Array.isArray(saved?.interests) ? saved!.interests.filter((x): x is string => typeof x === "string") : [],
      drive: Boolean(saved?.drive),
      pet: Boolean(saved?.pet),
      long: Boolean(saved?.long),
      checked: saved?.checked && typeof saved.checked === "object" ? saved.checked : {},
    }),
    [saved],
  );

  const update = (patch: Partial<Saved>) => writeKey(KEY, JSON.stringify({ ...state, ...patch }));

  const tags = useMemo(() => {
    const set = new Set<JpChecklistTag>();
    if (state.who) set.add(state.who as JpChecklistTag);
    if (state.season) set.add(state.season as JpChecklistTag);
    for (const interest of state.interests) set.add(interest as JpChecklistTag);
    if (state.drive) set.add("flag:drive");
    if (state.pet) set.add("flag:pet");
    if (state.long) set.add("flag:long");
    return set;
  }, [state]);

  const items: JpChecklistItem[] = useMemo(() => {
    const extras = jpChecklistExtra.filter((item) => item.tags.some((tag) => tags.has(tag)));
    return [...jpChecklistBase, ...extras];
  }, [tags]);

  const done = items.filter((item) => state.checked?.[item.id]).length;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;

  const toggle = (id: string) => {
    const checked = { ...(state.checked ?? {}), [id]: !state.checked?.[id] };
    update({ checked });
  };

  const copyText = useMemo(() => {
    const lines = [
      locale === "ko" ? `일본 여행 체크리스트 (${done}/${items.length} 완료)` : `Japan trip checklist (${done}/${items.length} done)`,
      ...items.map((item) => `${state.checked?.[item.id] ? "[x]" : "[ ]"} ${item.label[locale]}`),
      locale === "ko" ? "체크한 내용은 이 브라우저에만 저장됩니다." : "Ticks are stored in this browser only.",
    ];
    return toPlainText(lines.join("\n"));
  }, [done, items, locale, state.checked]);

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
      <div className="panel p-4 md:p-5">
        <p className="eyebrow">{locale === "ko" ? "조건 고르기" : "PICK YOUR TRIP"}</p>

        {jpChecklistOptionGroups.map((group) => (
          <fieldset key={group.key} className="mt-4">
            <legend className="label">{group.label[locale]}</legend>
            <div className="flex flex-wrap gap-1.5">
              {group.options.map((opt) => {
                const on = group.multi
                  ? state.interests.includes(opt.tag)
                  : group.key === "who"
                    ? state.who === opt.tag
                    : state.season === opt.tag;
                return (
                  <button
                    key={opt.tag}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      if (group.multi) {
                        update({
                          interests: on ? state.interests.filter((x) => x !== opt.tag) : [...state.interests, opt.tag],
                        });
                      } else if (group.key === "who") {
                        update({ who: on ? "" : opt.tag });
                      } else {
                        update({ season: on ? "" : opt.tag });
                      }
                    }}
                    className={`min-h-10 rounded-full border px-3.5 text-[13.5px] font-bold transition ${
                      on ? "border-gold bg-gold-soft text-ink" : "border-line bg-surface text-muted hover:border-ink"
                    }`}
                  >
                    {opt.label[locale]}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        <fieldset className="mt-4 border-t border-line pt-3">
          <legend className="label">{locale === "ko" ? "해당되면 체크" : "Check if they apply"}</legend>
          {(
            [
              { key: "drive", label: locale === "ko" ? "일본에서 운전할 예정" : "I plan to drive in Japan" },
              { key: "pet", label: locale === "ko" ? "반려동물을 데려갑니다" : "Travelling with a pet" },
              { key: "long", label: locale === "ko" ? "90일 넘게 머뭅니다" : "Staying more than 90 days" },
            ] as const
          ).map((row) => (
            <label key={row.key} className="flex cursor-pointer items-center justify-between gap-3 border-t border-line py-2 first:border-t-0">
              <span className="text-[13.5px] font-bold text-ink">{row.label}</span>
              <input
                type="checkbox"
                checked={Boolean(state[row.key])}
                onChange={(e) => update({ [row.key]: e.target.checked } as Partial<Saved>)}
                className="h-5 w-5 accent-[var(--gold)]"
              />
            </label>
          ))}
        </fieldset>

        <p className="mt-3 text-[12px] leading-relaxed text-muted">
          {locale === "ko"
            ? "체크한 항목은 이 브라우저에만 저장되고 서버로 보내지 않습니다."
            : "Ticks stay in this browser only and are never sent to a server."}
        </p>
      </div>

      <section aria-live="polite" className="min-w-0">
        <div className="panel p-4 md:p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="eyebrow">{locale === "ko" ? "출발 전 체크리스트" : "BEFORE YOU GO"}</p>
              <p className="mt-1.5 text-[22px] font-extrabold text-ink">
                {done} <span className="text-[15px] font-bold text-muted">/ {items.length}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => update({ checked: {} })}
              className="btn btn-line !min-h-10 !px-3 !text-[12.5px]"
            >
              {locale === "ko" ? "체크 초기화" : "Clear ticks"}
            </button>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <div className="h-full rounded-full bg-gold transition-[width]" style={{ width: `${pct}%` }} />
          </div>

          <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
            {items.map((item) => {
              const on = Boolean(state.checked?.[item.id]);
              return (
                <li key={item.id} className="border-t border-line">
                  <label className="flex cursor-pointer items-start gap-2.5 py-3">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(item.id)}
                      className="mt-[2px] h-5 w-5 shrink-0 accent-[var(--gold)]"
                    />
                    <span className={`text-[14px] leading-snug ${on ? "text-muted line-through" : "text-ink"}`}>
                      {item.label[locale]}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <CopyButton text={copyText} label={locale === "ko" ? "체크리스트 복사" : "Copy checklist"} copiedLabel={locale === "ko" ? "복사했어요" : "Copied"} />
          </div>
        </div>
      </section>
    </div>
  );
}
