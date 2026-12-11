import test from "node:test";
import assert from "node:assert/strict";

import { distanceMetres, dedupeItems, buildStats, mergeWithPrevious, nameKey } from "../lib/items.mjs";
import { parsePoint, parseElevation } from "../sources/wikidata.mjs";
import { kopisRecords, dataGoKrItems } from "../lib/http.mjs";
import { rotationFor, areaCodes } from "../sources/tourapi.mjs";
import { provinceCodeOf } from "../sources/gocamping.mjs";

test("좌표 파서는 한반도 밖 좌표를 버린다", () => {
  assert.deepEqual(parsePoint("Point(126.98 37.56)"), { lat: 37.56, lng: 126.98 });
  assert.equal(parsePoint("Point(-0.12 51.5)"), null, "런던 좌표는 버린다");
  assert.equal(parsePoint("Point(126.9)"), null);
  assert.equal(parsePoint(""), null);
});

test("해발 파서는 단위를 떼고 범위를 지킨다", () => {
  assert.equal(parseElevation("836"), 836);
  assert.equal(parseElevation("1708.0"), 1708);
  assert.equal(parseElevation("0"), null);
  assert.equal(parseElevation("9999"), null);
  assert.equal(parseElevation(""), null);
});

test("이름 키는 공백·괄호 설명을 지운다", () => {
  assert.equal(nameKey("북한산 (서울)"), nameKey("북한산"));
  assert.equal(nameKey("설악산"), "설악산");
});

test("같은 출처의 동명 항목은 합치지 않는다", () => {
  const items = [
    { id: "wd:1", source: "wikidata", category: "mountain", name: "국사봉", lat: 37.5, lng: 127.0 },
    { id: "wd:2", source: "wikidata", category: "mountain", name: "국사봉", lat: 36.1, lng: 127.8 },
  ];
  assert.equal(dedupeItems(items).length, 2);
});

test("출처가 다르고 같은 자리면 한 건으로 합친다", () => {
  const items = [
    { id: "tour:1", source: "tourapi", category: "attraction", name: "경복궁", lat: 37.5796, lng: 126.977 },
    { id: "wd:2", source: "wikidata", category: "attraction", name: "경복궁", lat: 37.5797, lng: 126.9771 },
  ];
  const kept = dedupeItems(items);
  assert.equal(kept.length, 1);
  assert.equal(kept[0].source, "tourapi", "1차 출처(TourAPI)를 남긴다");
});

test("실패한 출처의 이전 수집분은 남긴다", () => {
  const previous = [
    { id: "wd:1", source: "wikidata", category: "mountain", name: "북한산", lat: 37.66, lng: 126.99 },
    { id: "camp:9", source: "gocamping", category: "camp", name: "자라섬", lat: 37.83, lng: 127.5 },
  ];
  const fresh = [{ id: "wd:2", source: "wikidata", category: "temple", name: "화엄사", lat: 35.25, lng: 127.49 }];
  const merged = mergeWithPrevious(previous, fresh, new Set(["wikidata"]));
  assert.equal(merged.length, 2);
  assert.ok(merged.some((item) => item.id === "camp:9"));
  assert.ok(!merged.some((item) => item.id === "wd:1"), "활성 출처의 이전 항목은 새 결과로 대체");
});

test("통계는 항목 수와 일치한다", () => {
  const stats = buildStats([
    { id: "a", category: "mountain", province: "gangwon", lat: 37, lng: 128 },
    { id: "b", category: "mountain", province: "", lat: null, lng: null },
  ]);
  assert.equal(stats.total, 2);
  assert.equal(stats.withProvince, 1);
  assert.equal(stats.withCoords, 1);
  assert.equal(stats.byProvinceCategory["gangwon|mountain"], 1);
});

test("KOPIS XML 은 db 블록마다 한 건으로 읽는다", () => {
  const xml = `<dbs><db><mt20id>PF1</mt20id><prfnm><![CDATA[레미제라블]]></prfnm><prfpdfrom>2026.12.01</prfpdfrom><area>서울특별시</area></db>
  <db><mt20id>PF2</mt20id><prfnm>돈키호테</prfnm><area>부산광역시</area></db></dbs>`;
  const records = kopisRecords(xml);
  assert.equal(records.length, 2);
  assert.equal(records[0].prfnm, "레미제라블");
  assert.equal(records[1].area, "부산광역시");
});

test("공공데이터포털 응답은 결과 없음(빈 문자열)도 견딘다", () => {
  assert.deepEqual(dataGoKrItems({ response: { header: { resultCode: "00" }, body: { items: "" } } }), []);
  assert.deepEqual(
    dataGoKrItems({ response: { header: { resultCode: "00" }, body: { items: { item: [{ a: 1 }] } } } }),
    [{ a: 1 }],
  );
  assert.throws(
    () => dataGoKrItems({ response: { header: { resultCode: "30", resultMsg: "SERVICE_KEY_IS_NOT_REGISTERED" } } }),
    /resultCode 30/,
  );
});

test("TourAPI 순환은 9일마다 전국 17곳을 한 바퀴 돈다", () => {
  const day = 86_400_000;
  const seen = new Set();
  for (let offset = 0; offset < 18; offset += 1) {
    for (const [, code] of rotationFor(new Date(Date.UTC(2026, 0, 1) + offset * day))) seen.add(code);
  }
  assert.equal(seen.size, Object.keys(areaCodes).length);
});

test("시도 이름은 '강원특별자치도'·'강원' 둘 다 같은 코드로 본다", () => {
  assert.equal(provinceCodeOf("강원특별자치도"), "gangwon");
  assert.equal(provinceCodeOf("강원"), "gangwon");
  assert.equal(provinceCodeOf("경상북도"), "gyeongbuk");
  assert.equal(provinceCodeOf("제주특별자치도"), "jeju");
  assert.equal(provinceCodeOf("모르는지역"), "");
});

test("거리는 같은 점이면 0", () => {
  const a = { lat: 37.5, lng: 127 };
  assert.equal(distanceMetres(a, { ...b() }), 0);
  function b() {
    return { lat: 37.5, lng: 127 };
  }
});
