import { describe, expect, it } from "vitest";
import { dealById, dealCopyText, deals, dealsForCountry, dealCategories } from "@/data/deals";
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

  it("나라별 큐레이션 제휴 id 가 모두 실제 제휴로 이어진다", () => {
    for (const country of countries) {
      expect(country.deals.length, country.code).toBeGreaterThanOrEqual(3);
      for (const id of country.deals) {
        expect(dealById(id), `${country.code}:${id}`).toBeDefined();
      }
    }
  });

  it("나라 페이지는 큐레이션 제휴를 먼저 놓는다", () => {
    const rows = dealsForCountry("jp", 6, ["klook-japan", "airalo-esim"]);
    expect(rows[0].id).toBe("klook-japan");
    expect(rows[1].id).toBe("airalo-esim");
    expect(rows.length).toBeLessThanOrEqual(6);
    // 없는 id 를 넣어도 화면이 비지 않는다
    expect(dealsForCountry("jp", 6, ["no-such-deal"]).length).toBeGreaterThanOrEqual(3);
  });
});

describe("dealCopyText", () => {
  it("복사 문자열에는 마크다운 기호가 없다", () => {
    for (const deal of deals) {
      for (const locale of ["ko", "en"] as const) {
        const text = dealCopyText(deal, locale);
        // 링크 줄은 추적 URL 그대로 넣어야 하므로(밑줄은 URL 의 일부) 검사에서 뺀다.
        const prose = text
          .split("\n")
          .filter((line) => !line.startsWith("링크: ") && !line.startsWith("Link: "))
          .join("\n");
        expect(hasMarkdownSymbols(prose), `${deal.id}/${locale}`).toBe(false);
        expect(prose).not.toContain("**");
        expect(prose).not.toContain("#");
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
