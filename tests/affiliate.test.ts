import { describe, expect, it } from "vitest";
import { deals, dealById } from "@/data/deals";
import { affiliateStatus, dealUrl, pickUrl, trackedUrl, withMarker, TRAVELPAYOUTS_MARKER } from "@/lib/affiliate";
import { targets } from "../scripts/affiliate/targets.mjs";
import linkStore from "@/data/affiliate-links.json";

type Target = { id: string; url: string; network: string };
const list = targets as Target[];

describe("제휴 링크 계층", () => {
  it("deals.ts 의 모든 제휴가 생성 대상 목록에 있다", () => {
    const ids = new Set(list.map((target) => target.id));
    for (const deal of deals) {
      expect(ids.has(deal.id), deal.id).toBe(true);
    }
  });

  it("생성 대상에 유령 id 가 없다", () => {
    for (const target of list) {
      expect(dealById(target.id), target.id).toBeDefined();
    }
  });

  it("생성 대상 URL 은 deals.ts 의 공식 주소와 같다", () => {
    for (const target of list) {
      expect(dealById(target.id)?.url, target.id).toBe(target.url);
    }
  });

  it("모든 링크는 https 이고, 네트워크 구분이 있다", () => {
    for (const target of list) {
      expect(target.url.startsWith("https://"), target.id).toBe(true);
      expect(["travelpayouts", "marker", "manual"]).toContain(target.network);
    }
  });

  it("제휴 링크가 없으면 공식 주소 그대로 나간다", () => {
    const deal = { id: "no-such-deal", url: "https://example.com/" };
    expect(pickUrl(deal, {})).toBe("https://example.com/");
    expect(pickUrl(deal, { "no-such-deal": "" })).toBe("https://example.com/");
    expect(pickUrl(deal, { "no-such-deal": "javascript:alert(1)" })).toBe("https://example.com/");
    expect(pickUrl(deal, { "no-such-deal": "http://example.com/" })).toBe("https://example.com/");
  });

  it("제휴 링크가 있으면 그것을 쓴다", () => {
    const deal = { id: "agoda-stay", url: "https://www.agoda.com/" };
    expect(pickUrl(deal, { "agoda-stay": "https://agoda.tp.st/abc123" })).toBe("https://agoda.tp.st/abc123");
  });

  it("저장 파일의 링크는 생성 대상 id 안에만 있다", () => {
    const ids = new Set(list.map((target) => target.id));
    for (const id of Object.keys(linkStore.links ?? {})) {
      expect(ids.has(id), id).toBe(true);
    }
  });

  it("Travelpayouts 자체 상품 링크에는 파트너 마커가 붙는다", () => {
    expect(TRAVELPAYOUTS_MARKER).toBe("615785");
    expect(withMarker("https://www.aviasales.com/")).toBe("https://www.aviasales.com/?marker=615785");
    expect(withMarker("https://search.hotellook.com/")).toBe("https://search.hotellook.com/?marker=615785");
    expect(withMarker("https://www.aviasales.com/?marker=615785")).toBe("https://www.aviasales.com/?marker=615785");
    // 링크 API 로 받은 남의 브랜드 주소·http·잘못된 값은 그대로 둔다
    expect(withMarker("https://www.agoda.com/")).toBe("https://www.agoda.com/");
    expect(withMarker("https://agoda.tp.st/abc123")).toBe("https://agoda.tp.st/abc123");
    expect(withMarker("http://www.aviasales.com/")).toBe("http://www.aviasales.com/");
    expect(withMarker("not a url")).toBe("not a url");
  });

  it("항공·숙소 카드가 마커 링크로 나간다", () => {
    expect(dealUrl({ id: "aviasales-flight", url: "https://www.aviasales.com/" })).toContain("marker=615785");
    expect(dealUrl({ id: "hotellook-stay", url: "https://search.hotellook.com/" })).toContain("marker=615785");
  });

  it("지금 상태를 숨기지 않는다 — 승인 전에는 추적 링크 0건", () => {
    const status = affiliateStatus();
    expect(status.count).toBe(Object.keys(linkStore.links ?? {}).length);
    expect(status.live).toBe(status.count > 0);
    for (const deal of deals) {
      const url = dealUrl(deal);
      const tracked = trackedUrl(deal.id);
      expect(url).toBe(withMarker(tracked ?? deal.url));
    }
  });
});
