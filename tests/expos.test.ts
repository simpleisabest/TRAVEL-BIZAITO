import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { expoBySlug, expoGuides, expoPath, expoPathEn, expoVenueList } from "@/data/expo-guides";
import { EXPO_CHECK_LINE, EXPO_LEGAL_LINE, EXPO_REQUEST_LINE, SHOW_EXPO_INFO_BOT } from "@/config/expos";

const PUBLIC = path.join(process.cwd(), "public");

describe("expos data", () => {
  it("20~30곳을 수록하고 슬러그가 겹치지 않는다", () => {
    expect(expoGuides.length).toBeGreaterThanOrEqual(20);
    expect(expoGuides.length).toBeLessThanOrEqual(30);
    const slugs = expoGuides.map((guide) => guide.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("모든 일정은 2027년 1~3월 안에 있고 ISO 날짜와 월이 맞는다", () => {
    for (const guide of expoGuides) {
      expect(guide.startISO >= "2027-01-01" && guide.endISO <= "2027-03-31", guide.slug).toBe(true);
      expect(guide.startISO <= guide.endISO, guide.slug).toBe(true);
      expect([1, 2, 3]).toContain(guide.month);
      expect(guide.startISO.slice(5, 7)).toBe(String(guide.month).padStart(2, "0"));
      expect(guide.dates2027).toContain("2027년");
    }
  });

  it("6대 전시장이 모두 들어 있다", () => {
    expect(expoVenueList).toHaveLength(6);
    for (const venue of expoVenueList) {
      expect(expoGuides.some((guide) => guide.venueCode === venue.code), venue.code).toBe(true);
    }
  });

  it("QR PNG·SVG와 전시장 사진 파일이 실제로 있다", () => {
    for (const guide of expoGuides) {
      for (const publicPath of [guide.qrPng, guide.qrSvg, guide.cover]) {
        const file = path.join(PUBLIC, publicPath.replace(/^\//, ""));
        expect(existsSync(file), publicPath).toBe(true);
        expect(statSync(file).size, publicPath).toBeGreaterThan(200);
      }
    }
  });

  it("법적 안전선 문구와 안내봇 스위치 기본값(false)", () => {
    expect(EXPO_LEGAL_LINE).toBe("공식 주최측이 아닌 전시 정보 안내입니다.");
    expect(EXPO_CHECK_LINE).toBe("방문 전 주최측 공식 안내를 꼭 확인해 주세요.");
    expect(EXPO_REQUEST_LINE).toBe("정보 수정·삭제 요청: support@bizaito.com");
    expect(SHOW_EXPO_INFO_BOT).toBe(false);
  });

  it("경로 함수가 한국어·영어 주소를 만든다", () => {
    const guide = expoGuides[0];
    expect(expoPath(guide.slug)).toBe(`/expos/${guide.slug}/`);
    expect(expoPathEn(guide.slug)).toBe(`/en/expos/${guide.slug}/`);
    expect(expoBySlug(guide.slug)?.slug).toBe(guide.slug);
  });
});
