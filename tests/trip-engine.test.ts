import { describe, expect, it } from "vitest";
import {
  buildChecklist,
  buildItinerary,
  clampDays,
  clampParty,
  distributePercent,
  flightFactor,
  planBudget,
  recommendDestinations,
  toPlainText,
  hasMarkdownSymbols,
  MISC_RATE,
} from "@/lib/trip-engine";
import { countries, getCountry } from "@/data/countries";

const jp = getCountry("jp")!;
const kr = getCountry("kr")!;

describe("planBudget", () => {
  it("박수는 일수-1, 항공은 1회 왕복으로 계산한다", () => {
    const budget = planBudget({ origin: "kr", dest: "jp", days: 4, party: 2, style: "balanced", themes: [] });
    expect(budget.nights).toBe(3);
    expect(budget.days).toBe(4);
    expect(budget.lines.find((l) => l.key === "flight")!.amount).toBe(jp.budget.flight);
    expect(budget.lines.find((l) => l.key === "lodging")!.amount).toBe(jp.budget.lodging * 3);
    expect(budget.lines.find((l) => l.key === "food")!.amount).toBe(jp.budget.food * 4);
  });

  it("예비비는 소계의 8%가 되도록 맞춘다(반올림 포함)", () => {
    const b = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "balanced", themes: [] });
    const lines = Object.fromEntries(b.lines.map((l) => [l.key, l.amount]));
    const subtotal = lines.flight + lines.lodging + lines.food + lines.transport + lines.activity;
    const expectedMisc = Math.round(subtotal / (1 - MISC_RATE) / 1000) * 1000 - subtotal;
    expect(lines.misc).toBe(expectedMisc);
    expect(b.perPerson).toBe(subtotal + lines.misc);
  });

  it("인원을 곱하면 전체 합계가 된다", () => {
    const one = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "balanced", themes: [] });
    const three = planBudget({ origin: "kr", dest: "jp", days: 4, party: 3, style: "balanced", themes: [] });
    expect(three.total).toBe(one.perPerson * 3);
  });

  it("스타일은 알뜰 < 균형 < 여유 순으로 커진다", () => {
    const save = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "save", themes: [] });
    const balanced = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "balanced", themes: [] });
    const easy = planBudget({ origin: "kr", dest: "jp", days: 4, party: 1, style: "easy", themes: [] });
    expect(save.perPerson).toBeLessThan(balanced.perPerson);
    expect(balanced.perPerson).toBeLessThan(easy.perPerson);
  });

  it("국내 여행은 항공 0원 + 국내 이동비 추가", () => {
    const b = planBudget({ origin: "kr", dest: "kr", days: 3, party: 2, style: "balanced", themes: [] });
    expect(b.domestic).toBe(true);
    expect(b.lines.find((l) => l.key === "flight")!.amount).toBe(0);
    expect(b.lines.find((l) => l.key === "transport")!.amount).toBeGreaterThan(kr.budget.transport * 3);
  });

  it("1일~21일, 1명~10명으로 보정한다", () => {
    expect(clampDays(0)).toBe(1);
    expect(clampDays(99)).toBe(21);
    expect(clampDays(Number.NaN)).toBe(3);
    expect(clampParty(0)).toBe(1);
    expect(clampParty(50)).toBe(10);
  });

  it("같은 권역 출발은 항공 계수가 낮다", () => {
    expect(flightFactor("jp", "jp")).toBe(0);
    expect(flightFactor("kr", "jp")).toBe(1);
    expect(flightFactor("jp", "vn")).toBeLessThan(1);
    expect(flightFactor("fr", "jp")).toBeLessThan(1);
  });
});

describe("distributePercent", () => {
  it("항목 비율 합계가 정확히 100이다", () => {
    for (const country of countries) {
      const b = planBudget({ origin: "kr", dest: country.code, days: 5, party: 2, style: "balanced", themes: [] });
      const sum = b.lines.reduce((acc, line) => acc + line.pct, 0);
      expect(sum, country.code).toBe(100);
    }
  });

  it("금액이 0이면 비율도 0이다", () => {
    const lines = distributePercent({ flight: 0, lodging: 0, food: 0, transport: 0, activity: 0, misc: 0 }, 0);
    expect(lines.every((line) => line.pct === 0)).toBe(true);
  });
});

describe("buildItinerary", () => {
  it("요청한 일수만큼 날짜를 만든다", () => {
    expect(buildItinerary(jp, 1)).toHaveLength(1);
    expect(buildItinerary(jp, 4)).toHaveLength(4);
    expect(buildItinerary(jp, 9)).toHaveLength(9);
  });

  it("시드에 이미 나온 장소를 '자유 일정'으로 반복하지 않는다", () => {
    const itinerary = buildItinerary(jp, 6, []);
    const titles = itinerary.map((day) => day.title.ko);
    expect(new Set(titles).size).toBe(titles.length);
    for (const day of itinerary.filter((d) => d.freeform)) {
      expect(day.title.ko).not.toContain("후시미이나리");
      expect(day.title.ko).not.toContain("기요미즈데라");
    }
  });

  it("관심 테마를 주면 자유 일정 장소가 그 테마부터 채워진다", () => {
    const itinerary = buildItinerary(countries[0], 5, ["nature"]);
    const freeform = itinerary.find((day) => day.freeform)!;
    expect(freeform).toBeDefined();
    expect(freeform.title.ko.startsWith("자유 일정")).toBe(true);
  });
});

describe("buildChecklist", () => {
  it("기본 항목 + 나라별 항목을 합친다", () => {
    const list = buildChecklist(jp);
    expect(list.length).toBeGreaterThanOrEqual(8);
    expect(list.some((item) => item.id === "passport")).toBe(true);
    expect(list.some((item) => item.label.ko.includes("A형"))).toBe(true);
  });

  it("모든 나라에서 id가 겹치지 않는다", () => {
    for (const country of countries) {
      const ids = buildChecklist(country).map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});

describe("recommendDestinations", () => {
  it("도착지는 추천에서 제외한다", () => {
    const rows = recommendDestinations(countries, { origin: "kr", themes: [], month: 12, exclude: "jp" });
    expect(rows.some((row) => row.country.code === "jp")).toBe(false);
  });

  it("관심 테마가 맞는 나라가 위로 올라온다", () => {
    const beach = recommendDestinations(countries, { origin: "kr", themes: ["beach"], month: 7, exclude: "kr" });
    expect(beach[0].country.strengths).toContain("beach");
  });

  it("같은 조건이면 순서가 항상 같다", () => {
    const a = recommendDestinations(countries, { origin: "kr", themes: ["food"], month: 5 }).map((r) => r.country.code);
    const b = recommendDestinations(countries, { origin: "kr", themes: ["food"], month: 5 }).map((r) => r.country.code);
    expect(a).toEqual(b);
  });
});

describe("toPlainText — 복사 문자열에는 마크다운 기호가 없다", () => {
  it("별표·샵·백틱·인용 기호를 걷어낸다", () => {
    const raw = "**할인** #여행 `코드` > 인용 [링크](https://example.com)";
    const plain = toPlainText(raw);
    expect(plain).not.toMatch(/[*_`#>|]/);
    expect(plain).toContain("할인");
    expect(plain).toContain("https://example.com");
    expect(hasMarkdownSymbols(plain)).toBe(false);
  });

  it("줄바꿈은 유지하고 공백만 정리한다", () => {
    const plain = toPlainText("첫 줄   입니다\n\n\n둘째 줄");
    expect(plain).toBe("첫 줄 입니다\n\n둘째 줄");
  });
});
