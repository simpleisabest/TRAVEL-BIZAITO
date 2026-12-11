/**
 * 여행 DB 페이지 실화면 QA — 390×844 폰 화면 기준.
 *
 * 확인 항목: 콘솔 오류 0 · 실패 요청 0 · 가로 넘침 0 · h1 존재 · 공유 버튼 존재 ·
 * JSON-LD 파싱 성공 · 다크/라이트 둘 다. 스크린샷은 .work/qa/ 에 남긴다.
 *
 *   node scripts/qa-radar.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { readFileSync } from "node:fs";
import { createServer } from "./serve.mjs";

const PORT = 4394;
const OUT = new URL("../.work/qa/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

// 빌드가 읽는 것과 같은 스냅샷을 그대로 읽는다(별칭 해석 없이).
const snapshot = JSON.parse(readFileSync(new URL("../src/data/radar/latest.json", import.meta.url), "utf8"));
const provinces = snapshot.provinces;
const placed = snapshot.items.filter((item) => item.province && item.lat !== null && item.lng !== null);
const detailRule = {
  mountain: (item) => item.sitelinks >= 5,
  temple: (item) => item.sitelinks >= 3 || Boolean(item.website),
  museum: (item) => item.sitelinks >= 3 || Boolean(item.website),
  beach: () => true,
  attraction: () => true,
  park: () => true,
  lake: (item) => item.sitelinks >= 3,
  waterfall: (item) => item.sitelinks >= 3,
  festival: (item) => item.sitelinks >= 1,
  camp: () => true,
  performance: () => false,
};
const detailItems = placed.filter((item) => (detailRule[item.category] ?? (() => false))(item));
const spotPath = (item) => `/ko/spot/${item.sourceId.toLowerCase()}/`;

const sampleProvince = "gangwon";
const sampleSpot = detailItems.find((item) => item.province === sampleProvince) ?? detailItems[0];

const pages = [
  { name: "radar-hub-mobile", path: "/ko/radar/", width: 390, height: 844, full: true },
  { name: "radar-hub-dark", path: "/ko/radar/", width: 390, height: 844, full: true, dark: true },
  { name: "radar-province-mobile", path: `/ko/radar/${sampleProvince}/`, width: 390, height: 844, full: true },
  { name: "radar-province-dark", path: `/ko/radar/${sampleProvince}/`, width: 390, height: 844, full: true, dark: true },
  {
    name: "radar-province-category-mobile",
    path: `/ko/radar/${sampleProvince}/mountain/`,
    width: 390,
    height: 844,
    full: true,
  },
  { name: "radar-theme-mobile", path: "/ko/theme/mountain/", width: 390, height: 844, full: true },
  { name: "radar-spot-mobile", path: spotPath(sampleSpot), width: 390, height: 844, full: true },
  { name: "radar-spot-dark", path: spotPath(sampleSpot), width: 390, height: 844, full: true, dark: true },
  { name: "radar-hub-desktop", path: "/ko/radar/", width: 1440, height: 1000, full: false },
  { name: "radar-province-desktop", path: `/ko/radar/${sampleProvince}/`, width: 1440, height: 1000, full: false },
  { name: "radar-spot-desktop", path: spotPath(sampleSpot), width: 1440, height: 1000, full: false },
  // 기존 화면 회귀 확인
  { name: "home-mobile", path: "/ko/", width: 390, height: 844, full: false },
  { name: "events-mobile", path: "/ko/events/", width: 390, height: 844, full: false },
];

const server = createServer();
await new Promise((resolve) => server.listen(PORT, resolve));
const browser = await chromium.launch();
const failures = [];

for (const shot of pages) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 2,
    colorScheme: shot.dark ? "dark" : "light",
    locale: "ko-KR",
  });
  if (shot.dark) {
    await context.addInitScript(() => {
      try {
        localStorage.setItem("trip-theme", "dark");
      } catch {}
    });
  }
  const page = await context.newPage();
  const errors = [];
  const failedRequests = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("response", (response) => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
  });

  const response = await page.goto(`http://localhost:${PORT}${shot.path}`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    document.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      img.decoding = "sync";
    });
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      Array.from(document.images).map((img) => (img.complete ? Promise.resolve() : img.decode().catch(() => {}))),
    );
  });
  await page.waitForTimeout(300);

  const facts = await page.evaluate(() => {
    const docWidth = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
    const wide = Array.from(document.querySelectorAll("body *"))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.right > window.innerWidth + 1.5;
      })
      .slice(0, 5)
      .map((element) => `${element.tagName}.${String(element.className).slice(0, 40)}`);
    const ld = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((node) => {
      try {
        JSON.parse(node.textContent ?? "");
        return "ok";
      } catch {
        return "bad";
      }
    });
    return {
      title: document.title,
      h1: document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
      docWidth,
      viewport: window.innerWidth,
      wide,
      share: Boolean(document.querySelector('button[aria-label="공유"]')),
      ld,
      theme: document.documentElement.getAttribute("data-theme") ?? "light",
      bodyBg: getComputedStyle(document.body).backgroundColor,
    };
  });

  await page.screenshot({ path: `${OUT}${shot.name}.png`, fullPage: shot.full });

  const problems = [];
  if (response?.status() !== 200) problems.push(`HTTP ${response?.status()}`);
  if (errors.length) problems.push(`콘솔오류 ${errors.slice(0, 2).join(" | ")}`);
  if (failedRequests.length) problems.push(`실패요청 ${failedRequests.slice(0, 2).join(" | ")}`);
  if (facts.docWidth > facts.viewport + 1) problems.push(`가로넘침 ${facts.docWidth}>${facts.viewport} ${facts.wide.join(",")}`);
  if (!facts.h1) problems.push("h1 없음");
  if (!facts.share) problems.push("공유 버튼 없음");
  if (facts.ld.includes("bad")) problems.push("JSON-LD 파싱 실패");
  if (shot.dark && facts.theme !== "dark") problems.push(`다크 미적용(${facts.theme}, ${facts.bodyBg})`);

  const status = problems.length ? `FAIL ${problems.join(" / ")}` : "ok";
  if (problems.length) failures.push({ page: shot.name, problems });
  console.log(`${shot.name.padEnd(32)} ${status}  h1="${facts.h1.slice(0, 40)}"`);
  await context.close();
}

// 오늘 갱신된 데이터 수치가 화면에 그대로 찍히는지 한 번 더 확인
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`http://localhost:${PORT}/ko/radar/`, { waitUntil: "networkidle" });
  const text = await page.evaluate(() => document.body.innerText);
  const total = String(snapshot.stats.total.toLocaleString("ko-KR"));
  if (!text.includes(total)) failures.push({ page: "radar-hub-number", problems: [`총계 ${total} 미표시`] });
  console.log(`radar-hub-number                 ${text.includes(total) ? "ok" : "FAIL"}  총 ${total}건 표시`);
  await context.close();
}

// 지역 페이지 누락 확인 — 17개 시도가 모두 200 인지
{
  const context = await browser.newContext();
  const page = await context.newPage();
  for (const province of provinces) {
    const res = await page.goto(`http://localhost:${PORT}/ko/radar/${province.code}/`, { waitUntil: "domcontentloaded" });
    if (res?.status() !== 200) failures.push({ page: province.code, problems: [`HTTP ${res?.status()}`] });
  }
  console.log(`시도 17곳 확인 완료`);
  await context.close();
}

await browser.close();
server.close();

if (failures.length) {
  console.error(`\nQA 실패 ${failures.length}건`);
  for (const failure of failures) console.error(`- ${failure.page}: ${failure.problems.join(" / ")}`);
  process.exit(1);
}
console.log("\nQA 통과 — 콘솔 오류 0 · 가로 넘침 0 · 공유 버튼/JSON-LD 정상");
