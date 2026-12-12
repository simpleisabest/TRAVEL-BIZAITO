import { describe, expect, it } from "vitest";
import { dealById } from "@/data/deals";
import { toolkitGroups } from "@/data/toolkit";
import { dealUrl, trackedUrl, TRAVELPAYOUTS_MARKER } from "@/lib/affiliate";
import { getDict, locales } from "@/i18n";

const ids = toolkitGroups.flatMap((group) => [...group.dealIds]);

describe("트래블 툴킷", () => {
  it("모든 항목이 실제 제휴(deals.ts)로 이어진다", () => {
    for (const id of ids) {
      expect(dealById(id), id).toBeDefined();
    }
  });

  it("같은 제휴를 두 번 넣지 않는다", () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("모든 항목에 Travelpayouts 추적 링크가 발급되어 있다", () => {
    for (const id of ids) {
      const url = trackedUrl(id);
      expect(url, id).not.toBeNull();
      expect(url!, id).toContain(`marker=${TRAVELPAYOUTS_MARKER}`);
    }
  });

  it("화면 링크도 그 추적 링크를 그대로 쓴다", () => {
    for (const id of ids) {
      const deal = dealById(id)!;
      expect(dealUrl(deal)).toBe(trackedUrl(id));
    }
  });

  it("그룹 이름·설명이 두 언어 사전에 모두 있다", () => {
    for (const locale of locales) {
      const dict = getDict(locale);
      for (const group of toolkitGroups) {
        expect(dict.toolkit.groups[group.key], `${locale}:${group.key}`).toBeTruthy();
        expect(dict.toolkit.hints[group.key], `${locale}:${group.key}`).toBeTruthy();
      }
    }
  });
});
