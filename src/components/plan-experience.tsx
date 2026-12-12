"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { Country, CountryCode, ThemeKey } from "@/data/countries";
import type { Deal } from "@/data/deals";
import { dealCopyText } from "@/data/deals";
import { themeKeys, themeLabels } from "@/data/themes";
import type { Dictionary } from "@/i18n";
import { formatKrw, formatKrwShort } from "@/lib/format";
import { dealUrl } from "@/lib/affiliate";
import { LINE_COLORS } from "@/lib/colors";
import { writeKey, useStoredJson } from "@/lib/storage";
import {
  buildChecklist,
  buildItinerary,
  planBudget,
  recommendDestinations,
  type Style,
} from "@/lib/trip-engine";
import { CopyButton } from "@/components/copy-button";

const PLAN_KEY = "trip-plan-v1";

type SavedPlan = {
  origin?: CountryCode;
  dest?: CountryCode;
  days?: number;
  party?: number;
  style?: Style;
  themes?: ThemeKey[];
};

type Props = {
  locale: "ko" | "en";
  dict: Dictionary;
  countries: readonly Country[];
  deals: readonly Deal[];
  initialDest?: CountryCode;
  month: number;
};

export function PlanExperience({ locale, dict, countries, deals, initialDest, month }: Props) {
  const t = dict.planner;
  const list = countries;

  const saved = useStoredJson<SavedPlan>(PLAN_KEY);
  const defaults = useMemo(
    () => ({
      origin: "kr" as CountryCode,
      dest: (initialDest ?? "jp") as CountryCode,
      days: 4,
      party: 2,
      style: "balanced" as Style,
      themes: [] as ThemeKey[],
    }),
    [initialDest],
  );

  const plan = useMemo(() => {
    const validCodes = new Set(list.map((c) => c.code));
    const pickCode = (value: unknown, fallback: CountryCode) =>
      typeof value === "string" && validCodes.has(value as CountryCode) ? (value as CountryCode) : fallback;
    const rawDays = Number(saved?.days);
    const rawParty = Number(saved?.party);
    return {
      origin: pickCode(saved?.origin, defaults.origin),
      dest: pickCode(saved?.dest, defaults.dest),
      days: Number.isFinite(rawDays) ? Math.min(14, Math.max(1, Math.round(rawDays))) : defaults.days,
      party: Number.isFinite(rawParty) ? Math.min(10, Math.max(1, Math.round(rawParty))) : defaults.party,
      style: (["save", "balanced", "easy"] as Style[]).includes(saved?.style as Style)
        ? (saved!.style as Style)
        : defaults.style,
      themes: Array.isArray(saved?.themes)
        ? saved!.themes.filter((theme): theme is ThemeKey => themeKeys.includes(theme))
        : defaults.themes,
    };
  }, [saved, defaults, list]);

  const { origin, dest, days, party, style, themes } = plan;

  function update(patch: Partial<SavedPlan>) {
    writeKey(PLAN_KEY, JSON.stringify({ ...plan, ...patch }));
  }

  const checkKey = `trip-check-${dest}`;
  const checked = useStoredJson<Record<string, boolean>>(checkKey) ?? {};

  function toggleCheck(id: string) {
    writeKey(checkKey, JSON.stringify({ ...checked, [id]: !checked[id] }));
  }

  const destCountry = list.find((c) => c.code === dest) ?? list[1] ?? list[0];

  const budget = useMemo(
    () => planBudget({ origin, dest, days, party, style, themes }),
    [origin, dest, days, party, style, themes],
  );
  const itinerary = useMemo(() => buildItinerary(destCountry, days, themes), [destCountry, days, themes]);
  const checklist = useMemo(() => buildChecklist(destCountry), [destCountry]);
  const recommended = useMemo(
    () => recommendDestinations(list, { origin, themes, month, exclude: dest }).slice(0, 5),
    [list, origin, themes, month, dest],
  );

  const doneCount = checklist.filter((item) => checked[item.id]).length;

  const bookingDeals = useMemo(() => {
    const pick = (category: string, ids: string[]) => {
      const byId = ids.map((id) => deals.find((d) => d.id === id)).find(Boolean);
      if (byId) return byId as Deal;
      return deals.find((d) => d.category === category && (d.countries === "all" || d.countries.includes(dest))) as Deal | undefined;
    };
    return [
      { key: "flight", deal: pick("flight", ["skyscanner-flight"]) },
      { key: "stay", deal: pick("stay", ["booking-stay"]) },
      { key: "activity", deal: pick("activity", []) },
      { key: "esim", deal: pick("esim", ["airalo-esim"]) },
    ].filter((row): row is { key: string; deal: Deal } => Boolean(row.deal));
  }, [deals, dest]);

  // 도넛 조각 — 오프셋을 미리 계산해 렌더 중 변수 재할당을 피한다.
  const circumference = 2 * Math.PI * 52;
  const segments = useMemo(() => {
    return budget.lines.map((line, index) => {
      const length = (circumference * line.pct) / 100;
      const offset = budget.lines
        .slice(0, index)
        .reduce((sum, before) => sum + (circumference * before.pct) / 100, 0);
      return { key: line.key, length, offset, pct: line.pct };
    });
  }, [budget.lines, circumference]);

  return (
    <>
      {/* ② 조건 입력 — 히어로 아래로 살짝 걸치는 검색 바 */}
      <div className="relative z-20 -mt-16 px-0 md:-mt-14">
        <div className="shell">
          <form
            className="panel bg-surface p-3 shadow-[var(--shadow-lift)] md:p-4"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("plan")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <div className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_auto_auto_auto] md:items-end md:gap-3">
              <label className="col-span-1">
                <span className="label">{t.origin}</span>
                <select className="field" value={origin} onChange={(e) => update({ origin: e.target.value as CountryCode })}>
                  {list.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name[locale]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="col-span-1">
                <span className="label">{t.destination}</span>
                <select className="field" value={dest} onChange={(e) => update({ dest: e.target.value as CountryCode })}>
                  {list.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name[locale]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="label">{t.days}</span>
                <select className="field md:w-[86px]" value={days} onChange={(e) => update({ days: Number(e.target.value) })}>
                  {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                      {locale === "ko" ? "일" : "d"}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="label">{t.party}</span>
                <select className="field md:w-[86px]" value={party} onChange={(e) => update({ party: Number(e.target.value) })}>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                      {locale === "ko" ? "명" : "p"}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn btn-gold col-span-2 w-full md:col-span-1 md:w-auto md:!h-11 md:!px-6">
                {t.calculate}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3 md:flex-row md:items-center md:gap-4">
              <div className="flex shrink-0 items-center gap-1 rounded-[3px] border border-line p-0.5">
                {(["save", "balanced", "easy"] as Style[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update({ style: s })}
                    className={`px-3 py-1.5 text-[12.5px] font-bold transition ${
                      style === s ? "bg-ink text-paper" : "text-muted hover:text-ink"
                    }`}
                    title={t.styleHints[s]}
                  >
                    {t.styles[s]}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {themeKeys.map((key) => {
                  const active = themes.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        update({ themes: themes.includes(key) ? themes.filter((item) => item !== key) : [...themes, key] })
                      }
                      className={`border px-2.5 py-1 text-[12px] font-semibold transition ${
                        active ? "border-gold bg-gold-soft text-ink" : "border-line text-muted hover:border-ink hover:text-ink"
                      }`}
                    >
                      {themeLabels[key][locale]}
                    </button>
                  );
                })}
              </div>
            </div>
          </form>
          <p className="mt-3 text-[12px] text-muted">{t.themesHint}</p>
        </div>
      </div>

      {/* ③ 경비 계산(도넛) */}
      <section id="plan" className="shell scroll-mt-20 py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">{locale === "ko" ? "STEP 1 · 경비 계산" : "STEP 1 · Cost"}</p>
            <h2 className="display mt-2 text-[26px] md:text-[32px]">{t.resultTitle}</h2>
          </div>
          <p className="text-[12.5px] text-muted">
            {t.nightsNote.replace("{days}", String(days)).replace("{nights}", String(budget.nights))}
          </p>
        </div>

        <div className="mt-7 grid gap-8 md:grid-cols-[300px_1fr] md:gap-12">
          <div>
            <div className="relative mx-auto aspect-square w-[260px] max-w-full">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label={t.breakdown}>
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--surface-2)" strokeWidth="13" />
                {segments.map((segment) => (
                  <circle
                    key={segment.key}
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke={LINE_COLORS[segment.key]}
                    strokeWidth="13"
                    strokeDasharray={`${Math.max(0, segment.length - 1.2)} ${circumference}`}
                    strokeDashoffset={-segment.offset}
                    strokeLinecap="butt"
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{t.perPerson}</span>
                <span data-testid="per-person" className="display mt-1 text-[30px]">{formatKrwShort(budget.perPerson, locale)}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-[12px] text-muted">
                  <span aria-hidden="true">{destCountry.flag}</span>
                  {destCountry.name[locale]}
                </span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{t.perDay}</p>
                <p className="mt-1 text-[15px] font-extrabold">{formatKrw(budget.perDay, locale)}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                  {t.total} · {party}
                  {locale === "ko" ? "명" : "p"}
                </p>
                <p className="mt-1 text-[15px] font-extrabold">{formatKrw(budget.total, locale)}</p>
              </div>
            </div>
          </div>

          <div>
            <ul className="divide-y divide-line">
              {budget.lines.map((line) => (
                <li key={line.key} className="flex items-center gap-3 py-3">
                  <span className="h-2.5 w-2.5 shrink-0" style={{ background: LINE_COLORS[line.key] }} aria-hidden="true" />
                  <span className="w-20 shrink-0 text-[13px] font-bold">{t.lines[line.key]}</span>
                  <span className="h-1.5 flex-1 overflow-hidden bg-surface-2">
                    <span className="block h-full" style={{ width: `${line.pct}%`, background: LINE_COLORS[line.key] }} />
                  </span>
                  <span className="w-10 shrink-0 text-right text-[12px] tabular-nums text-muted">{line.pct}%</span>
                  <span className="w-24 shrink-0 text-right text-[13.5px] font-bold tabular-nums">
                    {formatKrw(line.amount, locale)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-start justify-between gap-4 border-t border-line pt-3">
              <span className="text-[13px] font-bold">{t.total}</span>
              <span className="display text-[22px]">{formatKrw(budget.perPerson, locale)}</span>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-muted">{t.estimateNote}</p>
            {budget.domestic && <p className="mt-1 text-[12px] text-muted">{t.flightNote}</p>}
            {origin === dest && <p className="mt-1 text-[12px] text-muted">{t.sameCountry}</p>}
          </div>
        </div>
      </section>

      {/* ④ 추천 여행지 */}
      <section className="rule">
        <div className="shell py-10 md:py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{locale === "ko" ? "추천 여행지" : "Picks for you"}</p>
              <h2 className="display mt-2 text-[24px] md:text-[30px]">
                {locale === "ko" ? "이 조건에서 순서가 바뀌는 곳" : "Where the ranking moves"}
              </h2>
            </div>
            <Link href={`/${locale}/guides/`} className="hidden shrink-0 text-[13px] font-bold text-gold hover:underline sm:block">
              {dict.guides.open} →
            </Link>
          </div>

          <div className="feed -mx-4 mt-6 px-4 md:mx-0 md:px-0">
            {recommended.map(({ country, reasons }) => {
              const est = planBudget({ origin, dest: country.code, days: 4, party: 1, style: "balanced", themes });
              const season = country.bestMonths.includes(month);
              return (
                <Link key={country.code} href={`/${locale}/${country.code}/`} className="group w-[240px] md:w-[272px]">
                  <div className="photo photo-zoom h-[170px] w-full md:h-[190px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={country.photos[0]} alt={`${country.name[locale]} — ${country.capital[locale]}`} loading="lazy" decoding="async" />
                    <span className="absolute left-2.5 top-2.5 bg-black/55 px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur">
                      {country.iso}
                    </span>
                    {season && (
                      <span className="absolute right-2.5 top-2.5 bg-gold px-1.5 py-0.5 text-[10.5px] font-bold text-white">
                        {dict.guides.bestSeason}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-[16px] font-extrabold tracking-[-0.02em] group-hover:text-gold">
                    {country.name[locale]}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[12.5px] text-muted">{country.tagline[locale]}</p>
                  <p className="mt-1.5 text-[12.5px] font-semibold">
                    {dict.guides.fromBudget} · {formatKrwShort(est.perPerson, locale)}
                  </p>
                  {reasons.includes("near") && (
                    <p className="mt-0.5 text-[11.5px] text-gold">
                      {locale === "ko" ? "같은 권역 · 이동이 짧음" : "Same region, short hop"}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ⑤ 상세 일정 */}
      <section id="itinerary" className="rule scroll-mt-20">
        <div className="shell py-10 md:py-14">
          <p className="eyebrow">{dict.itinerary.step}</p>
          <h2 className="display mt-2 text-[24px] md:text-[30px]">
            {dict.itinerary.title.replace("{country}", destCountry.name[locale]).replace("{days}", String(days))}
          </h2>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{dict.itinerary.subtitle}</p>

          <ol className="mt-7 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {itinerary.map((day) => (
              <li key={day.day} className="border-t border-line py-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold">
                    {dict.itinerary.day.replace("{n}", String(day.day))}
                  </span>
                  <h3 className="text-[16px] font-extrabold">{day.title[locale]}</h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {day.items.map((item, i) => (
                    <li key={`${day.day}-${i}`} className="grid grid-cols-[46px_1fr] gap-2">
                      <span className="text-[12px] font-bold tabular-nums text-muted">{item.time}</span>
                      <span>
                        <span className="block text-[13.5px] font-semibold leading-snug">{item.title[locale]}</span>
                        {item.note && <span className="mt-0.5 block text-[11.5px] leading-snug text-muted">{item.note[locale]}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[12px] text-muted">{dict.itinerary.note}</p>
        </div>
      </section>

      {/* ⑥⑧ 예약 — 액티비티·할인코드 + 항공권·숙소 */}
      <section id="booking" className="rule scroll-mt-20 bg-surface-2/50">
        <div className="shell py-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">{dict.booking.step}</p>
              <h2 className="display mt-2 text-[24px] md:text-[30px]">{dict.booking.title}</h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{dict.booking.subtitle}</p>
            </div>
            <Link href={`/${locale}/deals/`} className="text-[13px] font-bold text-gold hover:underline">
              {dict.deals.title} →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {bookingDeals.map(({ key, deal }) => (
              <article key={key} className="panel flex flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">
                    {dict.booking[key as "flight" | "stay" | "activity" | "esim"]}
                  </span>
                  <span className="tag">{dict.booking.affiliateBadge}</span>
                </div>
                <h3 className="mt-2 text-[15.5px] font-extrabold leading-snug">{deal.title[locale]}</h3>
                <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-relaxed text-muted">{deal.benefit[locale]}</p>
                <p className="mt-2 text-[11.5px] text-muted">
                  {deal.partner[locale]} · {dict.deals.verified} {deal.verifiedAt}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  <a href={dealUrl(deal)} target="_blank" rel="noopener noreferrer sponsored" className="btn btn-ink !min-h-9 !px-3 !text-[12.5px]">
                    {dict.booking.open}
                  </a>
                  <CopyButton text={dealCopyText(deal, locale)} label={dict.booking.copy} copiedLabel={dict.booking.copied} compact />
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[11.5px] leading-relaxed text-muted">{dict.booking.copyHint}</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{dict.deals.codeNote}</p>
        </div>
      </section>

      {/* ⑦ 체크리스트 */}
      <section id="checklist" className="rule scroll-mt-20">
        <div className="shell py-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">{dict.checklist.step}</p>
              <h2 className="display mt-2 text-[24px] md:text-[30px]">{dict.checklist.title}</h2>
              <p className="mt-2 text-[13px] text-muted">{dict.checklist.subtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[12.5px] font-bold text-muted">
                {dict.checklist.progress.replace("{done}", String(doneCount)).replace("{total}", String(checklist.length))}
              </span>
              <button type="button" onClick={() => writeKey(checkKey, null)} className="text-[12px] font-bold text-gold hover:underline">
                {dict.checklist.reset}
              </button>
            </div>
          </div>

          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {checklist.map((item) => (
              <li key={item.id} className="border-t border-line">
                <label className="flex cursor-pointer items-start gap-3 py-3">
                  <input
                    type="checkbox"
                    checked={Boolean(checked[item.id])}
                    onChange={() => toggleCheck(item.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--gold)]"
                  />
                  <span className={`text-[13.5px] leading-snug ${checked[item.id] ? "text-muted line-through" : ""}`}>
                    {item.label[locale]}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
