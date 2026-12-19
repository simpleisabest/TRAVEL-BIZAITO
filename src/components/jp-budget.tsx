"use client";

import { useMemo } from "react";
import { getCountry, type ThemeKey } from "@/data/countries";
import { themeKeys, themeLabels } from "@/data/themes";
import type { Locale } from "@/i18n";
import { formatKrw, formatKrwShort, monthLabel } from "@/lib/format";
import { LINE_COLORS } from "@/lib/colors";
import { writeKey, useStoredJson } from "@/lib/storage";
import { buildItinerary, planBudget, toPlainText, type Style } from "@/lib/trip-engine";
import { jpDateLabel, type JpRate } from "@/lib/japan";
import { CopyButton } from "@/components/copy-button";

type Saved = { days?: number; party?: number; style?: Style; themes?: ThemeKey[] };

const KEY = "jp-budget-v1";
const STYLES: Style[] = ["save", "balanced", "easy"];
const STYLE_LABEL: Record<Style, { ko: string; en: string }> = {
  save: { ko: "알뜰", en: "Save" },
  balanced: { ko: "균형", en: "Balanced" },
  easy: { ko: "여유", en: "Easy" },
};
const STYLE_HINT: Record<Style, { ko: string; en: string }> = {
  save: { ko: "게스트하우스·현지 식당 중심", en: "Hostels and local diners" },
  balanced: { ko: "3성급 숙소·하루 한 번 맛집", en: "3-star stays and one nice meal a day" },
  easy: { ko: "4성급 이상·택시·투어 위주", en: "4-star+, taxis and tours" },
};
const LINE_LABEL: Record<string, { ko: string; en: string }> = {
  flight: { ko: "항공", en: "Flights" },
  lodging: { ko: "숙소", en: "Stay" },
  food: { ko: "식비", en: "Food" },
  transport: { ko: "교통", en: "Transport" },
  activity: { ko: "액티비티", en: "Activities" },
  misc: { ko: "예비비", en: "Buffer" },
};
const JP_THEMES: ThemeKey[] = ["food", "city", "history", "nature", "shopping", "festival", "photo", "family"];

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

export function JpBudget({ locale, rate }: { locale: Locale; rate: JpRate | null }) {
  const country = getCountry("jp")!;
  const saved = useStoredJson<Saved>(KEY);

  const plan = useMemo(() => {
    return {
      days: clampInt(saved?.days, 1, 21, 4),
      party: clampInt(saved?.party, 1, 10, 2),
      style: (STYLES.includes(saved?.style as Style) ? (saved!.style as Style) : "balanced") as Style,
      themes: Array.isArray(saved?.themes)
        ? saved!.themes.filter((t): t is ThemeKey => themeKeys.includes(t) && JP_THEMES.includes(t))
        : ([] as ThemeKey[]),
    };
  }, [saved]);

  const update = (patch: Partial<Saved>) => writeKey(KEY, JSON.stringify({ ...plan, ...patch }));

  const budget = useMemo(
    () => planBudget({ origin: "kr", dest: "jp", days: plan.days, party: plan.party, style: plan.style, themes: plan.themes }),
    [plan],
  );
  const itinerary = useMemo(() => buildItinerary(country, plan.days, plan.themes), [country, plan.days, plan.themes]);

  const jpy = rate ? Math.round(budget.perPerson / rate.krw) : null;
  const jpyTotal = rate ? Math.round(budget.total / rate.krw) : null;

  const copyText = useMemo(() => {
    const lines = [
      locale === "ko" ? "일본 여행 예산 (예상치)" : "Japan trip budget (estimate)",
      locale === "ko"
        ? `${plan.days}일 ${budget.nights}박 · ${plan.party}명 · ${STYLE_LABEL[plan.style].ko}`
        : `${plan.days} days ${budget.nights} nights · ${plan.party} people · ${STYLE_LABEL[plan.style].en}`,
      ...budget.lines.map((line) => `${LINE_LABEL[line.key][locale]}: ${formatKrw(line.amount, locale)} (${line.pct}%)`),
      locale === "ko" ? `1인 합계: ${formatKrw(budget.perPerson, locale)}` : `Per person total: ${formatKrw(budget.perPerson, locale)}`,
      locale === "ko" ? `전체 합계: ${formatKrw(budget.total, locale)}` : `Group total: ${formatKrw(budget.total, locale)}`,
      jpy !== null && rate
        ? locale === "ko"
          ? `엔화 환산: 1인 약 ${jpy.toLocaleString("ko-KR")}엔 (1엔 = ${rate.krw}원 · ${rate.date} ECB 기준환율)`
          : `In yen: about ${jpy.toLocaleString("en-US")} JPY per person (1 JPY = ${rate.krw} KRW · ECB ${rate.date})`
        : "",
      locale === "ko" ? "환율·성수기·숙소 등급에 따라 달라지는 예상치입니다." : "An estimate; rates, season and hotel class move it.",
    ].filter(Boolean);
    return toPlainText(lines.join("\n"));
  }, [budget, jpy, locale, plan, rate]);

  return (
    <div className="mt-8">
      <form
        className="panel p-4 md:p-5"
        onSubmit={(e) => {
          e.preventDefault();
          document.getElementById("jp-budget-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label>
            <span className="label">{locale === "ko" ? "여행 일수" : "Days"}</span>
            <select className="field" value={plan.days} onChange={(e) => update({ days: Number(e.target.value) })}>
              {Array.from({ length: 21 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                  {locale === "ko" ? "일" : " days"}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">{locale === "ko" ? "인원" : "Travellers"}</span>
            <select className="field" value={plan.party} onChange={(e) => update({ party: Number(e.target.value) })}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                  {locale === "ko" ? "명" : " p"}
                </option>
              ))}
            </select>
          </label>
          <div className="sm:col-span-2">
            <span className="label">{locale === "ko" ? "여행 스타일" : "Travel style"}</span>
            <div className="flex gap-1.5" role="group" aria-label={locale === "ko" ? "여행 스타일" : "Travel style"}>
              {STYLES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={plan.style === s}
                  onClick={() => update({ style: s })}
                  className={`min-h-11 flex-1 rounded-[4px] border px-2 text-[14px] font-bold transition ${
                    plan.style === s ? "border-gold bg-gold-soft text-ink" : "border-line bg-surface text-muted hover:border-ink"
                  }`}
                >
                  {STYLE_LABEL[s][locale]}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[12px] text-muted">{STYLE_HINT[plan.style][locale]}</p>
          </div>
        </div>

        <div className="mt-4 border-t border-line pt-3.5">
          <span className="label">{locale === "ko" ? "관심 테마 — 일정 뼈대에 반영" : "Interests — shapes the day-by-day outline"}</span>
          <div className="flex flex-wrap gap-1.5">
            {JP_THEMES.map((theme) => {
              const on = plan.themes.includes(theme);
              return (
                <button
                  key={theme}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    update({ themes: on ? plan.themes.filter((t) => t !== theme) : [...plan.themes, theme] })
                  }
                  className={`inline-flex min-h-10 items-center rounded-full border px-3.5 text-[13.5px] font-bold transition ${
                    on ? "border-gold bg-gold-soft text-ink" : "border-line bg-surface text-muted hover:border-ink"
                  }`}
                >
                  {themeLabels[theme][locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" className="btn btn-gold !min-h-12 !px-5 !text-[15px]">
            {locale === "ko" ? "경비 계산하기" : "Calculate"}
          </button>
          <button type="button" onClick={() => writeKey(KEY, null)} className="btn btn-line !min-h-12 !px-4 !text-[14px]">
            {locale === "ko" ? "초기화" : "Reset"}
          </button>
        </div>
      </form>

      <section id="jp-budget-result" className="mt-6 scroll-mt-20" aria-live="polite">
        <div className="grid gap-4 md:grid-cols-[minmax(0,340px)_1fr] md:items-start">
          <div className="panel p-4 md:p-5">
            <p className="eyebrow">{locale === "ko" ? "예상 경비" : "ESTIMATED COST"}</p>
            <p className="mt-2 text-[32px] font-extrabold leading-none tracking-[-0.03em] text-ink md:text-[38px]">
              {formatKrwShort(budget.perPerson, locale)}
            </p>
            <p className="mt-1.5 text-[13px] text-muted">
              {locale === "ko"
                ? `${plan.days}일 ${budget.nights}박 기준 · 1인 예상치`
                : `${plan.days} days, ${budget.nights} nights · per person estimate`}
            </p>
            {jpy !== null && rate && (
              <p className="mt-2 text-[14px] font-bold text-ink">
                {locale === "ko" ? `약 ¥${jpy.toLocaleString("ko-KR")} 엔` : `about ¥${jpy.toLocaleString("en-US")}`}
                <span className="ml-1.5 text-[12px] font-normal text-muted">
                  {locale === "ko" ? `(1엔 = ${rate.krw}원 · ${rate.date})` : `(1 JPY = ${rate.krw} KRW · ${rate.date})`}
                </span>
              </p>
            )}

            <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-3 text-[13px]">
              <div>
                <dt className="text-muted">{locale === "ko" ? "일행 전체" : "Whole party"}</dt>
                <dd className="mt-0.5 text-[16px] font-extrabold text-ink">{formatKrw(budget.total, locale)}</dd>
                {jpyTotal !== null && rate && (
                  <dd className="text-[12px] text-muted">
                    {locale === "ko" ? `약 ¥${jpyTotal.toLocaleString("ko-KR")}` : `about ¥${jpyTotal.toLocaleString("en-US")}`}
                  </dd>
                )}
              </div>
              <div>
                <dt className="text-muted">{locale === "ko" ? "1일 평균(1인)" : "Per day, per person"}</dt>
                <dd className="mt-0.5 text-[16px] font-extrabold text-ink">{formatKrwShort(budget.perDay, locale)}</dd>
              </div>
            </dl>

            <ul className="mt-4 divide-y divide-line border-t border-line">
              {budget.lines.map((line) => (
                <li key={line.key} className="flex items-center gap-2 py-2 text-[13.5px]">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: LINE_COLORS[line.key] }} aria-hidden="true" />
                  <span className="flex-1 font-semibold">{LINE_LABEL[line.key][locale]}</span>
                  <span className="tabular-nums text-muted">{formatKrw(line.amount, locale)}</span>
                  <span className="w-9 text-right text-[12px] tabular-nums text-muted">{line.pct}%</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <CopyButton text={copyText} label={locale === "ko" ? "예산 복사" : "Copy budget"} copiedLabel={locale === "ko" ? "복사했어요" : "Copied"} />
            </div>
            <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
              {locale === "ko"
                ? "환율·항공권 성수기·숙소 등급에 따라 달라지는 예상치입니다. 실제 결제 금액은 예약처에서 확인하세요."
                : "An estimate: exchange rates, peak fares and hotel class move it. Confirm the final price at the booking partner."}
            </p>
            {rate && (
              <p className="mt-1 text-[11.5px] text-muted">
                {locale === "ko"
                  ? `환율: Frankfurter(ECB 기준환율) ${jpDateLabel(rate.date, "ko")} · 1엔 = ${rate.krw}원`
                  : `Rate: Frankfurter (ECB reference rate) ${rate.date} · 1 JPY = ${rate.krw} KRW`}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-[20px] font-extrabold text-ink">
                {locale === "ko" ? `일본 ${plan.days}일 일정 뼈대` : `Japan, ${plan.days} days — an outline`}
              </h2>
            </div>
            <p className="mt-1 text-[13px] text-muted">
              {locale === "ko"
                ? "이동 동선을 최소로 잡은 초안입니다. 숙소 위치에 따라 순서를 바꾸세요."
                : "A draft that keeps travel short. Reorder it around where you stay."}
            </p>
            <ol className="mt-3">
              {itinerary.map((day) => (
                <li key={day.day} className="border-t border-line py-3.5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-gold">
                      DAY {day.day}
                    </span>
                    <h3 className="text-[15.5px] font-extrabold text-ink">{day.title[locale]}</h3>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {day.items.map((item, i) => (
                      <li key={`${day.day}-${i}`} className="grid grid-cols-[46px_1fr] gap-2">
                        <span className="text-[12.5px] font-bold tabular-nums text-muted">{item.time}</span>
                        <span className="text-[14px] leading-snug text-ink">
                          {item.title[locale]}
                          {item.note && <span className="mt-0.5 block text-[12px] text-muted">{item.note[locale]}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="mt-2 text-[12px] text-muted">
              {locale === "ko"
                ? `참고: ${country.bestMonths.map((m) => monthLabel(m, "ko")).join(" · ")}이 가기 좋은 달입니다. 운영시간·휴무는 방문 전 공식 안내로 확인하세요.`
                : `Tip: ${country.bestMonths.map((m) => monthLabel(m, "en")).join(", ")} are the best months. Check hours and closed days before you go.`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
