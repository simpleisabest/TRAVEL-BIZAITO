import type { Country, CountryCode, DayItem, ThemeKey } from "@/data/countries";
import { getCountry } from "@/data/countries";
import type { Localized } from "@/i18n";

export type Style = "save" | "balanced" | "easy";
export type BudgetKey = "flight" | "lodging" | "food" | "transport" | "activity" | "misc";

export type PlanInput = {
  origin: CountryCode;
  dest: CountryCode;
  days: number;
  party: number;
  style: Style;
  themes: ThemeKey[];
};

export type BudgetLine = { key: BudgetKey; amount: number; pct: number };

export type Budget = {
  lines: BudgetLine[];
  /** 1인 기준 합계 */
  perPerson: number;
  /** 일행 전체 합계 */
  total: number;
  perDay: number;
  nights: number;
  days: number;
  party: number;
  domestic: boolean;
};

export const STYLE_FACTOR: Record<Style, { lodging: number; food: number; transport: number; activity: number }> = {
  save: { lodging: 0.62, food: 0.7, transport: 0.75, activity: 0.6 },
  balanced: { lodging: 1, food: 1, transport: 1, activity: 1 },
  easy: { lodging: 1.8, food: 1.5, transport: 1.3, activity: 1.4 },
};

export const MISC_RATE = 0.08;

export function clampDays(days: number): number {
  if (!Number.isFinite(days)) return 3;
  return Math.min(21, Math.max(1, Math.round(days)));
}

export function clampParty(party: number): number {
  if (!Number.isFinite(party)) return 1;
  return Math.min(10, Math.max(1, Math.round(party)));
}

/**
 * 출발지 → 도착지 항공비 계수.
 * 기준값은 '한국 출발' 기준이므로, 다른 출발지는 지역 근접도로 보정한다.
 */
export function flightFactor(origin: CountryCode, dest: CountryCode): number {
  if (origin === dest) return 0;
  const from = getCountry(origin);
  const to = getCountry(dest);
  if (!from || !to) return 1;
  if (from.code === "kr" || to.code === "kr") return 1;
  if (from.region === to.region) return 0.4;
  return 0.75;
}

/** 예산 항목별 금액(1인). 반올림은 1,000원 단위. */
export function planBudget(input: PlanInput): Budget {
  const dest = getCountry(input.dest) ?? getCountry("kr")!;
  const days = clampDays(input.days);
  const party = clampParty(input.party);
  const style = STYLE_FACTOR[input.style] ?? STYLE_FACTOR.balanced;
  const nights = Math.max(0, days - 1);
  const domestic = input.origin === input.dest || (input.origin === "kr" && input.dest === "kr");

  const round = (value: number) => Math.round(value / 1000) * 1000;

  const flightBase = domestic ? 0 : dest.budget.flight * flightFactor(input.origin, input.dest);
  // 국내 여행: 항공 대신 장거리 이동비를 교통에 더한다.
  const domesticExtra = domestic ? 58000 : 0;

  const lodging = round(dest.budget.lodging * style.lodging * nights);
  const food = round(dest.budget.food * style.food * days);
  const transport = round((dest.budget.transport * style.transport * days) + domesticExtra);
  const activity = round(dest.budget.activity * style.activity * days);
  const flight = round(flightBase);

  const subtotal = flight + lodging + food + transport + activity;
  const misc = round(subtotal / (1 - MISC_RATE)) - subtotal;
  const perPerson = flight + lodging + food + transport + activity + misc;

  const amounts: Record<BudgetKey, number> = { flight, lodging, food, transport, activity, misc };
  const lines = distributePercent(amounts, perPerson);

  return {
    lines,
    perPerson,
    total: perPerson * party,
    perDay: Math.round(perPerson / days / 1000) * 1000,
    nights,
    days,
    party,
    domestic,
  };
}

/**
 * 항목 비율(%) — 반올림 오차는 가장 큰 항목에 몰아 합계가 정확히 100이 되게 한다.
 * (도넛 그래프 조각이 100%에서 어긋나지 않도록)
 */
export function distributePercent(amounts: Record<BudgetKey, number>, total: number): BudgetLine[] {
  const keys = Object.keys(amounts) as BudgetKey[];
  if (total <= 0) {
    return keys.map((key) => ({ key, amount: amounts[key], pct: 0 }));
  }
  const raw = keys.map((key) => ({ key, amount: amounts[key], pct: (amounts[key] / total) * 100 }));
  const floored = raw.map((row) => ({ ...row, pct: Math.floor(row.pct) }));
  let rest = 100 - floored.reduce((sum, row) => sum + row.pct, 0);
  const order = [...floored].sort((a, b) => b.pct - a.pct || b.amount - a.amount);
  for (let i = 0; i < order.length && rest > 0; i += 1) {
    order[i].pct += 1;
    rest -= 1;
  }
  return keys.map((key) => {
    const row = order.find((r) => r.key === key) ?? floored.find((r) => r.key === key)!;
    return { key: row.key, amount: row.amount, pct: row.pct };
  });
}

export type ItineraryDay = { day: number; title: Localized; items: DayItem[]; freeform: boolean };

/**
 * 나라별 3일 시드 + 관심 테마를 날짜 수에 맞춰 늘린다.
 * 3일을 넘으면 관심 테마에 맞는 명소를 하루씩 붙여 '자유 일정'으로 채운다.
 */
export function buildItinerary(country: Country, days: number, themes: ThemeKey[] = []): ItineraryDay[] {
  const total = clampDays(days);
  const seeds = country.daySeeds;
  const out: ItineraryDay[] = [];

  for (let i = 0; i < Math.min(total, seeds.length); i += 1) {
    out.push({ day: i + 1, title: seeds[i].title, items: seeds[i].items, freeform: false });
  }

  if (total > seeds.length) {
    // 이미 시드 일정에 들어간 곳은 빼고 채운다(같은 곳을 두 번 넣지 않는다)
    const used = seeds.flatMap((seed) => seed.items.map((item) => item.title.ko));
    const pool = rankHighlights(country, themes).filter(
      (spot) => !used.some((title) => title.includes(spot.name.ko) || spot.name.ko.includes(title)),
    );
    const safePool = pool.length > 0 ? pool : rankHighlights(country, themes);
    for (let i = seeds.length; i < total; i += 1) {
      const spot = safePool[(i - seeds.length) % safePool.length];
      out.push({
        day: i + 1,
        title: { ko: `자유 일정 · ${spot.name.ko}`, en: `Free day · ${spot.name.en}` },
        items: [
          { time: "10:00", title: spot.name, note: spot.why },
          { time: "13:00", title: { ko: "근처에서 점심", en: "Lunch nearby" } },
          { time: "16:00", title: { ko: "카페·산책", en: "Cafe and a walk" } },
          { time: "19:00", title: { ko: "숙소 근처 저녁", en: "Dinner near the stay" } },
        ],
        freeform: true,
      });
    }
  }
  return out;
}

export function rankHighlights(country: Country, themes: ThemeKey[]) {
  const score = (tags: ThemeKey[]) => tags.reduce((sum, tag) => sum + (themes.includes(tag) ? 1 : 0), 0);
  return [...country.highlights].sort((a, b) => score(b.themes) - score(a.themes));
}

export type ChecklistItem = { id: string; label: Localized; group: "document" | "money" | "gear" | "place" };

export function buildChecklist(country: Country): ChecklistItem[] {
  const base: ChecklistItem[] = [
    { id: "passport", label: { ko: "여권 유효기간 6개월 이상 확인", en: "Passport valid 6+ months" }, group: "document" },
    { id: "tickets", label: { ko: "항공·숙소 예약 확인서 저장", en: "Save flight and stay confirmations" }, group: "document" },
    { id: "insurance", label: { ko: "여행자 보험 가입", en: "Travel insurance" }, group: "document" },
    { id: "card", label: { ko: "해외 결제 카드·소액 현금", en: "Overseas card and some cash" }, group: "money" },
    { id: "esim", label: { ko: "유심·eSIM 또는 로밍 준비", en: "SIM, eSIM or roaming ready" }, group: "money" },
    {
      id: "plug",
      label: {
        ko: `변환 플러그(${country.plug.shape}형 · ${country.plug.volt})`,
        en: `Plug adapter (type ${country.plug.shape} · ${country.plug.volt})`,
      },
      group: "gear",
    },
    { id: "copies", label: { ko: "여권·예약 사본 클라우드 저장", en: "Cloud copy of passport and bookings" }, group: "document" },
  ];
  const extra = country.checklist.map<ChecklistItem>((item) => ({ id: item.id, label: item.label, group: "place" }));
  return [...base, ...extra];
}

export type ScoredCountry = { country: Country; score: number; reasons: string[] };

/** 추천 여행지 — 관심 테마·지역 근접·지금 가기 좋은 달로 점수를 매긴다. */
export function recommendDestinations(
  countries: readonly Country[],
  input: { origin: CountryCode; themes: ThemeKey[]; month: number; exclude?: CountryCode },
): ScoredCountry[] {
  const origin = getCountry(input.origin);
  return countries
    .filter((country) => country.code !== input.exclude)
    .map((country) => {
      const reasons: string[] = [];
      let score = 0;

      const themeHits = country.strengths.filter((tag) => input.themes.includes(tag));
      score += themeHits.length * 2.5;
      if (themeHits.length) reasons.push(`theme:${themeHits.join(",")}`);

      if (country.bestMonths.includes(input.month)) {
        score += 1.5;
        reasons.push("season");
      }
      if (origin && country.region === origin.region) {
        score += 1;
        reasons.push("near");
      }
      if (country.code === input.origin) {
        score -= 3;
        reasons.push("origin");
      }
      // 같은 점수에서 순서가 흔들리지 않게 코드 기준 미세 가중치
      score += (11 - country.code.charCodeAt(0) % 11) * 0.001;
      return { country, score, reasons };
    })
    .sort((a, b) => b.score - a.score || a.country.name.ko.localeCompare(b.country.name.ko));
}

/**
 * 복사할 문자열은 언제나 '순수 텍스트'다.
 * 마크다운 기호(#, *, _, `, [, ], >)와 연속 공백을 걷어내고 줄바꿈만 남긴다.
 */
export function toPlainText(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```/g, ""))
    .replace(/[*_`#>~|]/g, "")
    .replace(/\[([^\]]*)\]\(([^)]*)\)/g, "$1 $2")
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function hasMarkdownSymbols(text: string): boolean {
  return /[*_`#>|]|\[[^\]]*\]\(/.test(text);
}
