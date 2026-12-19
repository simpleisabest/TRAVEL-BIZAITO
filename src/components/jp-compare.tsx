"use client";

import { useMemo, useState } from "react";
import { getCountry } from "@/data/countries";
import type { Locale } from "@/i18n";
import { formatKrwShort } from "@/lib/format";
import { MISC_RATE, planBudget, toPlainText } from "@/lib/trip-engine";
import { jpCities, jpCityKeys, type JpCityKey } from "@/data/japan";
import { CopyButton } from "@/components/copy-button";

export type JpCityLive = {
  wikiCount: number;
  weather: { textKo: string; textEn: string; max: string; min: string; pop: string } | null;
};

const DAYS = 4;

function cityPerPerson(key: JpCityKey): number {
  const base = planBudget({ origin: "kr", dest: "jp", days: DAYS, party: 1, style: "balanced", themes: [] });
  const f = jpCities[key].factor;
  const amount: Record<string, number> = Object.fromEntries(base.lines.map((l) => [l.key, l.amount]));
  const subtotal =
    (amount.flight ?? 0) +
    Math.round(((amount.lodging ?? 0) * f.lodging) / 1000) * 1000 +
    Math.round(((amount.food ?? 0) * f.food) / 1000) * 1000 +
    Math.round(((amount.transport ?? 0) * f.transport) / 1000) * 1000 +
    Math.round(((amount.activity ?? 0) * f.activity) / 1000) * 1000;
  const withBuffer = Math.round(subtotal / (1 - MISC_RATE) / 1000) * 1000;
  return withBuffer;
}

export function JpCompare({ locale, live, rateKrw }: { locale: Locale; live: Record<JpCityKey, JpCityLive>; rateKrw: number | null }) {
  const [a, setA] = useState<JpCityKey>("tokyo");
  const [b, setB] = useState<JpCityKey>("kyoto");

  const country = getCountry("jp")!;
  const costs = useMemo(() => {
    const out = {} as Record<JpCityKey, number>;
    for (const k of jpCityKeys) out[k] = cityPerPerson(k);
    return out;
  }, []);

  const swap = () => {
    setA(b);
    setB(a);
  };

  const rows: { label: string; a: string; b: string; better?: "a" | "b" | "none" }[] = [
    {
      label: locale === "ko" ? "한 줄 성격" : "In a line",
      a: jpCities[a].tagline[locale],
      b: jpCities[b].tagline[locale],
    },
    {
      label: locale === "ko" ? "이런 여행에" : "Best for",
      a: jpCities[a].bestFor[locale],
      b: jpCities[b].bestFor[locale],
    },
    {
      label: locale === "ko" ? "예상 경비 · 1인 3박 4일 · 균형" : "Estimated cost · 4 days, 1 person, balanced",
      a: `${formatKrwShort(costs[a], locale)}${rateKrw ? ` · 약 ¥${Math.round(costs[a] / rateKrw).toLocaleString("ko-KR")}` : ""}`,
      b: `${formatKrwShort(costs[b], locale)}${rateKrw ? ` · 약 ¥${Math.round(costs[b] / rateKrw).toLocaleString("ko-KR")}` : ""}`,
      better: costs[a] === costs[b] ? "none" : costs[a] < costs[b] ? "a" : "b",
    },
    {
      label: locale === "ko" ? "위키데이터 관광 항목 (수집)" : "Wikidata attractions (collected)",
      a: `${live[a].wikiCount.toLocaleString("ko-KR")}${locale === "ko" ? "건" : ""}`,
      b: `${live[b].wikiCount.toLocaleString("ko-KR")}${locale === "ko" ? "건" : ""}`,
      better: live[a].wikiCount === live[b].wikiCount ? "none" : live[a].wikiCount > live[b].wikiCount ? "a" : "b",
    },
    {
      label: locale === "ko" ? "기상청 오늘 날씨" : "JMA weather today",
      a: live[a].weather ? `${live[a].weather![locale === "ko" ? "textKo" : "textEn"]} ${live[a].weather!.max}°/${live[a].weather!.min}°` : "—",
      b: live[b].weather ? `${live[b].weather![locale === "ko" ? "textKo" : "textEn"]} ${live[b].weather!.max}°/${live[b].weather!.min}°` : "—",
    },
    {
      label: locale === "ko" ? "도쿄에서 기차로" : "By train from Tokyo",
      a: jpCities[a].railFromTokyo[locale],
      b: jpCities[b].railFromTokyo[locale],
    },
    {
      label: locale === "ko" ? "가기 좋은 달 (일본 공통)" : "Best months (Japan-wide)",
      a: country.bestMonths.map((m) => (locale === "ko" ? `${m}월` : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1])).join(" · "),
      b: country.bestMonths.map((m) => (locale === "ko" ? `${m}월` : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1])).join(" · "),
    },
  ];

  const copyText = (() => {
    const lines = [
      locale === "ko" ? `일본 도시 비교: ${jpCities[a].name.ko} vs ${jpCities[b].name.ko}` : `Japan city compare: ${jpCities[a].name.en} vs ${jpCities[b].name.en}`,
      ...rows.map((r) => `${r.label}\n  ${jpCities[a].name[locale]}: ${r.a}\n  ${jpCities[b].name[locale]}: ${r.b}`),
      locale === "ko"
        ? "예상 경비는 국가 평균 단가에 도시 배수를 곱한 추정치이고, 관광 항목 수는 수집일 기준 Wikidata 건수입니다."
        : "Costs are estimates from the country base rate with a city factor; attraction counts are Wikidata items at collection time.",
    ];
    return toPlainText(lines.join("\n"));
  })();

  const selectClass = "field !min-h-12 !text-[16px] !font-extrabold";

  return (
    <div className="mt-8">
      <div className="panel p-4 md:p-5">
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2 md:gap-4">
          <label className="min-w-0">
            <span className="label">{locale === "ko" ? "도시 A" : "City A"}</span>
            <select className={selectClass} value={a} onChange={(e) => setA(e.target.value as JpCityKey)}>
              {jpCityKeys.map((k) => (
                <option key={k} value={k}>
                  {jpCities[k].name[locale]} ({jpCities[k].ja})
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={swap}
            aria-label={locale === "ko" ? "두 도시 바꾸기" : "Swap cities"}
            className="mb-[3px] inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-[17px] font-extrabold text-ink hover:border-gold"
          >
            ⇄
          </button>
          <label className="min-w-0">
            <span className="label">{locale === "ko" ? "도시 B" : "City B"}</span>
            <select className={selectClass} value={b} onChange={(e) => setB(e.target.value as JpCityKey)}>
              {jpCityKeys.map((k) => (
                <option key={k} value={k}>
                  {jpCities[k].name[locale]} ({jpCities[k].ja})
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-[8px] border border-line">
        <div className="grid grid-cols-[84px_1fr_1fr] gap-0 border-b border-line bg-gold-soft/60 md:grid-cols-[160px_1fr_1fr]">
          <span className="px-2 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted md:px-4">
            {locale === "ko" ? "항목" : "Item"}
          </span>
          <span className="px-2 py-2.5 text-[16px] font-extrabold text-ink md:px-4 md:text-[18px]">{jpCities[a].name[locale]}</span>
          <span className="px-2 py-2.5 text-[16px] font-extrabold text-ink md:px-4 md:text-[18px]">{jpCities[b].name[locale]}</span>
        </div>
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[84px_1fr_1fr] border-b border-line last:border-b-0 md:grid-cols-[160px_1fr_1fr]">
            <span className="bg-surface-2/60 px-2 py-3 text-[11.5px] font-bold leading-snug text-muted md:px-4 md:text-[13px]">
              {row.label}
            </span>
            <span
              className={`px-2 py-3 text-[13px] leading-relaxed text-ink md:px-4 md:text-[14.5px] ${
                row.better === "a" ? "bg-gold-soft/50 font-bold" : ""
              }`}
            >
              {row.a}
              {row.better === "a" && (
                <span className="ml-1.5 inline-block rounded-full bg-gold px-2 py-0.5 text-[10.5px] font-extrabold text-white align-middle">
                  {locale === "ko" ? "우세" : "better"}
                </span>
              )}
            </span>
            <span
              className={`border-l border-line px-2 py-3 text-[13px] leading-relaxed text-ink md:px-4 md:text-[14.5px] ${
                row.better === "b" ? "bg-gold-soft/50 font-bold" : ""
              }`}
            >
              {row.b}
              {row.better === "b" && (
                <span className="ml-1.5 inline-block rounded-full bg-gold px-2 py-0.5 text-[10.5px] font-extrabold text-white align-middle">
                  {locale === "ko" ? "우세" : "better"}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {[a, b].map((key) => (
          <div key={key} className="panel p-4">
            <p className="text-[16px] font-extrabold text-ink">
              {jpCities[key].name[locale]} <span className="text-[12px] font-normal text-muted">{jpCities[key].ja}</span>
            </p>
            <ul className="mt-2 space-y-1.5">
              {jpCities[key].strengths.map((s, i) => (
                <li key={i} className="flex gap-2 text-[13px] leading-snug text-ink/90">
                  <span className="mt-[3px] text-gold" aria-hidden="true">·</span>
                  <span>{s[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CopyButton text={copyText} label={locale === "ko" ? "비교 결과 복사" : "Copy comparison"} copiedLabel={locale === "ko" ? "복사했어요" : "Copied"} />
      </div>
      <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
        {locale === "ko"
          ? `예상 경비는 일본 평균 단가에 도시별 배수(추정)를 적용한 1인 기준값입니다. 실제 요금은 예약처에서 확인하세요. 위키데이터 관광 항목은 수집일 기준 도시 반경 안에서 수집한 건수이며, 날씨는 기상청 예보 JSON의 오늘 값입니다${rateKrw ? ` · 환율 1엔 = ${rateKrw}원` : ""}.`
          : `Cost is a per-person estimate: Japan base rate times a city factor. Check real prices at the booking partner. Wikidata counts are items collected within each city radius at collection time; weather is today's JMA forecast${rateKrw ? ` · rate 1 JPY = ${rateKrw} KRW` : ""}.`}
      </p>
    </div>
  );
}
