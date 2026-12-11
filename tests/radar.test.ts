import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

import {
  categories,
  detailItems,
  itemsOf,
  placedItems,
  provinceByCode,
  provinces,
  radar,
  spotPath,
} from "@/lib/radar";

const raw = JSON.parse(readFileSync(new URL("../src/data/radar/latest.json", import.meta.url), "utf8"));

describe("여행 DB 스냅샷", () => {
  it("생성 시각과 출처 상태가 기록돼 있다", () => {
    expect(Number.isNaN(Date.parse(raw.generatedAt))).toBe(false);
    expect(raw.sources.length).toBeGreaterThan(0);
    for (const source of raw.sources) {
      expect(["ok", "partial", "key_missing", "failed", "skipped"]).toContain(source.status);
    }
  });

  it("수집 건수와 항목 수가 일치한다(가짜 수치 금지)", () => {
    expect(raw.stats.total).toBe(raw.items.length);
    const byCategory = raw.items.reduce((acc: Record<string, number>, item: { category: string }) => {
      acc[item.category] = (acc[item.category] ?? 0) + 1;
      return acc;
    }, {});
    expect(byCategory).toEqual(raw.stats.byCategory);
  });

  it("인증키가 없는 keyed 출처는 0건·키 대기로 표시된다", () => {
    for (const source of raw.sources.filter((entry: { keyed: boolean }) => entry.keyed)) {
      if (source.status === "key_missing") {
        expect(source.items).toBe(0);
        expect(source.keyEnv).toBeTruthy();
      }
    }
  });

  it("항목 ID 는 중복이 없고 이름·분류가 비어 있지 않다", () => {
    const ids = new Set<string>();
    for (const item of radar.items) {
      expect(item.id, item.name).toBeTruthy();
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(categories.map((category) => category.code)).toContain(item.category);
      expect(ids.has(item.id), `중복 ID: ${item.id}`).toBe(false);
      ids.add(item.id);
    }
  });

  it("좌표는 한반도 범위 안에 있다", () => {
    for (const item of placedItems) {
      expect(item.lat).toBeGreaterThanOrEqual(33);
      expect(item.lat).toBeLessThanOrEqual(39.5);
      expect(item.lng).toBeGreaterThanOrEqual(124);
      expect(item.lng).toBeLessThanOrEqual(132.5);
    }
  });

  it("상세 페이지 항목은 지역과 좌표가 모두 있다", () => {
    expect(detailItems.length).toBeGreaterThan(100);
    for (const item of detailItems) {
      expect(item.province, item.name).toBeTruthy();
      expect(item.lat, item.name).not.toBeNull();
      expect(provinceByCode.has(item.province), item.name).toBe(true);
    }
  });

  it("상세 페이지 주소는 서로 겹치지 않는다", () => {
    const paths = detailItems.map((item) => spotPath(item));
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("시도별 합계가 전체 지역 확인 건수와 같다", () => {
    const sum = Object.values(radar.stats.byProvince).reduce((acc, count) => acc + count, 0);
    expect(sum).toBe(radar.stats.withProvince);
  });

  it("모든 시도는 정의돼 있고 코드가 겹치지 않는다", () => {
    expect(provinces.length).toBe(17);
    expect(new Set(provinces.map((province) => province.code)).size).toBe(17);
    for (const province of provinces) {
      expect(radar.stats.byProvince[province.code] ?? 0).toBeGreaterThanOrEqual(0);
    }
  });

  it("지역별 목록은 그 지역 항목만 담는다", () => {
    for (const province of provinces) {
      for (const item of itemsOf(province.code)) {
        expect(item.province).toBe(province.code);
        expect(item.lat).not.toBeNull();
      }
    }
  });
});
