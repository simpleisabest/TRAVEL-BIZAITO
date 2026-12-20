import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  HOTSPOT_CHECK_LINE,
  HOTSPOT_LEGAL_LINE,
  HOTSPOT_REQUEST_LINE,
  SHOW_HOTSPOT_INFO_BOT,
} from "@/config/hotspots";
import { guideFor, hubFor, placeHubs, relatedGuides } from "@/data/place-categories";
import { placeMetaDescription, placeMetaDescriptionEn } from "@/lib/place-seo";

const PUBLIC = path.join(process.cwd(), "public");

describe("hotspots part1 data", () => {
  it("1차 세 카테고리 각 12곳, 총 36곳을 수록하고 슬러그가 겹치지 않는다", () => {
    expect(placeHubs.markets.guides).toHaveLength(12);
    expect(placeHubs.hotspots.guides).toHaveLength(12);
    expect(placeHubs.venues.guides).toHaveLength(12);
    const part1 = [placeHubs.markets, placeHubs.hotspots, placeHubs.venues];
    const slugs = part1.flatMap((hub) => hub.guides.map((guide) => guide.slug));
    expect(slugs).toHaveLength(36);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("모든 항목이 필수 필드와 좌표·요약·FAQ를 갖춘다", () => {
    for (const hub of Object.values(placeHubs)) {
      for (const guide of hub.guides) {
        expect(guide.name.length, guide.slug).toBeGreaterThan(1);
        expect(guide.address.length, guide.slug).toBeGreaterThan(5);
        expect(Number.isFinite(guide.lat) && Number.isFinite(guide.lng), guide.slug).toBe(true);
        expect(guide.summary.length, guide.slug).toBeGreaterThanOrEqual(2);
        expect(guide.highlights.length, guide.slug).toBeGreaterThanOrEqual(4);
        expect(guide.faq.length, guide.slug).toBeGreaterThanOrEqual(2);
        expect(guide.en.summary.length, guide.slug).toBeGreaterThan(30);
      }
    }
  });

  it("필터에 쓰는 지역·유형이 데이터와 일치한다", () => {
    for (const hub of Object.values(placeHubs)) {
      for (const region of hub.regions) {
        expect(hub.guides.some((guide) => guide.regionGroup === region), `${hub.key}:${region}`).toBe(true);
      }
      for (const group of hub.typeGroups) {
        expect(hub.guides.some((guide) => guide.typeGroup === group), `${hub.key}:${group}`).toBe(true);
      }
    }
  });

  it("QR PNG·SVG와 대표 사진 파일이 실제로 있다", () => {
    for (const hub of Object.values(placeHubs)) {
      for (const guide of hub.guides) {
        for (const publicPath of [guide.qrPng, guide.qrSvg, guide.cover]) {
          const file = path.join(PUBLIC, publicPath.replace(/^\//, ""));
          expect(existsSync(file), publicPath).toBe(true);
          expect(statSync(file).size, publicPath).toBeGreaterThan(200);
        }
      }
    }
  });

  it("법적 안전선 문구와 안내봇 스위치 기본값(false)", () => {
    expect(HOTSPOT_LEGAL_LINE).toBe("공식 운영기관이 아닌 방문 정보 안내입니다.");
    expect(HOTSPOT_CHECK_LINE).toBe("방문 전 공식 안내를 꼭 확인해 주세요.");
    expect(HOTSPOT_REQUEST_LINE).toBe("정보 수정·삭제 요청: support@bizaito.com");
    expect(SHOW_HOTSPOT_INFO_BOT).toBe(false);
  });

  it("허브 메타 설명은 50~170자 안이다", () => {
    for (const hub of Object.values(placeHubs)) {
      for (const copy of [hub.ko, hub.en]) {
        expect(copy.description.length, copy.title).toBeGreaterThanOrEqual(50);
        expect(copy.description.length, copy.title).toBeLessThanOrEqual(170);
      }
    }
  });

  it("상세 메타 설명이 50~170자이고 경로·관련 장소가 동작한다", () => {
    for (const hub of Object.values(placeHubs)) {
      for (const guide of hub.guides) {
        const desc = placeMetaDescription(guide);
        expect(desc.length, guide.slug).toBeGreaterThanOrEqual(50);
        expect(desc.length, guide.slug).toBeLessThanOrEqual(170);
        const descEn = placeMetaDescriptionEn(guide);
        expect(descEn.length, guide.slug).toBeGreaterThanOrEqual(50);
        expect(descEn.length, guide.slug).toBeLessThanOrEqual(170);
        expect(guideFor(hub.key, guide.slug)?.slug).toBe(guide.slug);
        const related = relatedGuides(hub.key, guide, 3);
        expect(related).toHaveLength(3);
        expect(related.some((item) => item.slug === guide.slug)).toBe(false);
      }
      expect(hubFor(hub.key).guides.length).toBe(12);
    }
  });
});
