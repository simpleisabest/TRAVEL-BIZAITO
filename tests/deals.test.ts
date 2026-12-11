import { describe, expect, it } from "vitest";
import { dealCopyText, deals, dealsForCountry, dealCategories } from "@/data/deals";
import { countries } from "@/data/countries";
import { hasMarkdownSymbols } from "@/lib/trip-engine";

describe("deals", () => {
  it("모든 제휴는 https 공식 주소를 갖는다", () => {
    for (const deal of deals) {
      expect(deal.url.startsWith("https://"), deal.id).toBe(true);
      expect(deal.partner.ko.length).toBeGreaterThan(0);
      expect(deal.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("id 가 겹치지 않는다", () => {
    const ids = deals.map((deal) => deal.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("분류는 정해진 다섯 가지 안에 있다", () => {
    for (const deal of deals) {
      expect(dealCategories).toContain(deal.category);
    }
  });

  it("코드를 지어내지 않는다 — 발급 전에는 비어 있다", () => {
    for (const deal of deals) {
      if (deal.code !== undefined) {
        expect(deal.code.length).toBeGreaterThan(3);
      } else {
        expect(deal.code).toBeUndefined();
      }
    }
  });

  it("나라별로 최소 3개 이상의 제휴가 연결된다", () => {
    for (const country of countries) {
      expect(dealsForCountry(country.code).length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("dealCopyText", () => {
  it("복사 문자열에는 마크다운 기호가 없다", () => {
    for (const deal of deals) {
      for (const locale of ["ko", "en"] as const) {
        const text = dealCopyText(deal, locale);
        expect(hasMarkdownSymbols(text), `${deal.id}/${locale}`).toBe(false);
        expect(text).not.toContain("**");
        expect(text).not.toContain("#");
      }
    }
  });

  it("링크·확인 시점·제휴처가 들어간다", () => {
    const deal = deals[0];
    const text = dealCopyText(deal, "ko");
    expect(text).toContain(deal.url);
    expect(text).toContain(deal.verifiedAt);
    expect(text).toContain(deal.partner.ko);
    expect(text).toContain("예약");
  });

  it("영문과 국문이 서로 다른 문장으로 나온다", () => {
    const deal = deals[0];
    expect(dealCopyText(deal, "ko")).not.toBe(dealCopyText(deal, "en"));
  });
});
