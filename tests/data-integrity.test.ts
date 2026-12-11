import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { countries, getCountry } from "@/data/countries";
import { posts } from "@/data/posts";
import { festivals } from "@/data/festivals";
import { campsites, trails } from "@/data/camping";
import { familySites } from "@/config/family-sites";
import { safetyChecks } from "./helpers";

const PUBLIC = path.join(process.cwd(), "public");

function exists(publicPath: string): boolean {
  const file = path.join(PUBLIC, publicPath.replace(/^\//, ""));
  return existsSync(file) && statSync(file).size > 10_000;
}

describe("data integrity", () => {
  it("11개국이 모두 채워져 있다", () => {
    expect(countries).toHaveLength(11);
    for (const country of countries) {
      expect(country.highlights.length, country.code).toBeGreaterThanOrEqual(3);
      expect(country.daySeeds.length, country.code).toBeGreaterThanOrEqual(3);
      expect(country.photos.length, country.code).toBeGreaterThanOrEqual(2);
      expect(country.strengths.length, country.code).toBeGreaterThan(0);
      expect(country.bestMonths.length, country.code).toBeGreaterThan(0);
    }
  });

  it("모든 나라의 두 언어 문장이 비어 있지 않다", () => {
    for (const country of countries) {
      for (const field of ["name", "tagline", "intro", "entry", "bestNote"] as const) {
        const min = field === "name" ? 2 : 10;
        expect(country[field].ko.length, `${country.code}.${field}.ko`).toBeGreaterThanOrEqual(min);
        expect(country[field].en.length, `${country.code}.${field}.en`).toBeGreaterThanOrEqual(min === 2 ? 3 : 10);
      }
    }
  });

  it("국가 코드가 겹치지 않고 최저 예산이 양수다", () => {
    const codes = countries.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
    for (const country of countries) {
      expect(country.budget.food).toBeGreaterThan(0);
      expect(country.budget.lodging).toBeGreaterThan(0);
    }
  });

  it("블로그는 4편 이상, 각 글마다 CC0 실사 3~5장이 실제 파일로 있다", () => {
    expect(posts.length).toBeGreaterThanOrEqual(4);
    for (const post of posts) {
      expect(post.images.length, post.slug).toBeGreaterThanOrEqual(3);
      expect(post.images.length, post.slug).toBeLessThanOrEqual(5);
      expect(post.sections.length, post.slug).toBeGreaterThanOrEqual(4);
      for (const image of post.images) {
        expect(exists(image), `${post.slug} ${image}`).toBe(true);
      }
    }
  });

  it("나라별 사진 파일이 public/blog-images 에 실제로 있다", () => {
    for (const country of countries) {
      for (const photo of country.photos) {
        expect(exists(photo), `${country.code} ${photo}`).toBe(true);
      }
    }
  });

  it("축제는 10개 이상이고 월이 1~12 안에 있다", () => {
    expect(festivals.length).toBeGreaterThanOrEqual(10);
    for (const festival of festivals) {
      expect(festival.months.length).toBeGreaterThan(0);
      for (const month of festival.months) {
        expect(month).toBeGreaterThanOrEqual(1);
        expect(month).toBeLessThanOrEqual(12);
      }
      expect(festival.url.startsWith("https://")).toBe(true);
    }
  });

  it("나라별 축제 링크가 최소 한 곳은 있다", () => {
    for (const country of countries) {
      const own = festivals.filter((f) => f.country === country.code);
      expect(own.length, country.code).toBeGreaterThanOrEqual(1);
    }
  });

  it("캠핑장과 등산로가 채워져 있다", () => {
    expect(campsites.length).toBeGreaterThanOrEqual(5);
    expect(trails.length).toBeGreaterThanOrEqual(5);
  });

  it("패밀리 로고 파일이 모두 있다", () => {
    for (const family of familySites) {
      const file = family.icon === "travel" ? "/logo/trip-mark-256.png" : `/family-icons/${family.icon}.png`;
      expect(exists(file), family.id).toBe(true);
    }
  });

  it("제휴처가 없는 나라가 없다", () => {
    for (const country of countries) {
      expect(getCountry(country.code)!.deals.length).toBeGreaterThan(0);
    }
  });
});

describe("legal safe-guards", () => {
  it("가짜 후기·가짜 할인율 표현이 데이터에 없다", () => {
    const blob = JSON.stringify({ countries, posts, festivals });
    for (const banned of ["별점", "리뷰 1", "명이 예약", "누적 판매", "할인율 9", "실시간 예약"]) {
      expect(blob.includes(banned), banned).toBe(false);
    }
  });

  it("사진은 모두 위키미디어 공용 CC0/퍼블릭 도메인 목록에 있다", () => {
    const unused = safetyChecks.unsplashUrls(JSON.stringify({ countries, posts }));
    expect(unused).toEqual([]);
  });
});
