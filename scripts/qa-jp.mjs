import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

/**
 * 🇯🇵 일본 허브·5종 도구 390×844 실브라우저 QA.
 *  - 가로 넘침 0px · 콘솔 오류 0건 · h1 1개 · html lang · canonical · 내부 링크
 *  - 도구 상호작용(입력 → 결과 변화)과 localStorage 저장 확인
 *  - 스크린샷: /workspace/browser/jp-*-390.png
 *
 *   BASE=http://127.0.0.1:4412 node scripts/qa-jp.mjs
 */
const BASE = process.env.BASE || "http://127.0.0.1:4412";
const EXEC =
  process.env.CHROME ||
  "/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const SHOT_DIR = "/workspace/browser";
mkdirSync(SHOT_DIR, { recursive: true });

const PAGES = [
  { path: "/ko/jp/", key: "hub-ko" },
  { path: "/ko/jp/budget/", key: "budget-ko" },
  { path: "/ko/jp/check/", key: "check-ko" },
  { path: "/ko/jp/compare/", key: "compare-ko" },
  { path: "/ko/jp/checklist/", key: "checklist-ko" },
  { path: "/ko/jp/guide/", key: "guide-ko" },
  { path: "/en/jp/", key: "hub-en" },
  { path: "/en/jp/budget/", key: "budget-en" },
  { path: "/en/jp/check/", key: "check-en" },
  { path: "/en/jp/compare/", key: "compare-en" },
  { path: "/en/jp/checklist/", key: "checklist-en" },
  { path: "/en/jp/guide/", key: "guide-en" },
  { path: "/ko/radar/", key: "radar-ko (regression)" },
];

const browser = await chromium.launch({ executablePath: EXEC });
const report = [];

for (const item of PAGES) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 200));
  });
  page.on("pageerror", (err) => pageErrors.push(String(err).slice(0, 200)));

  const response = await page.goto(BASE + item.path, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(600);

  const metrics = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflow = doc.scrollWidth - doc.clientWidth;
    const wide = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > doc.clientWidth + 1 || r.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed") continue;
        wide.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").slice(0, 60), left: Math.round(r.left), right: Math.round(r.right) });
      }
    }
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
    const description = document.querySelector('meta[name="description"]')?.getAttribute("content") || "";
    const jsonLd = document.querySelectorAll('script[type="application/ld+json"]').length;
    const tel = Array.from(document.querySelectorAll('a[href^="tel:"]')).map((a) => a.getAttribute("href"));
    const h1 = document.querySelectorAll("h1").length;
    const innerLinks = Array.from(document.querySelectorAll('a[href^="/"]')).map((a) => a.getAttribute("href"));
    return {
      title: document.title,
      lang: doc.lang,
      overflow,
      wide: wide.slice(0, 6),
      h1,
      canonical,
      descLen: description.length,
      jsonLd,
      tel: [...new Set(tel)],
      internalLinks: [...new Set(innerLinks)].filter((h) => h.startsWith("/ko/jp") || h.startsWith("/en/jp")).slice(0, 20),
      docHeight: doc.scrollHeight,
    };
  });

  // 내부 링크 HTTP 200 확인(일본 관련 링크 + 도구 간 링크)
  const linkChecks = [];
  for (const href of metrics.internalLinks) {
    try {
      const res = await context.request.get(BASE + href);
      linkChecks.push({ href, status: res.status() });
    } catch (e) {
      linkChecks.push({ href, status: 0 });
    }
  }

  let interaction = null;

  if (item.path === "/ko/jp/budget/") {
    const before = await page.locator("#jp-budget-result p.text-\\[32px\\], #jp-budget-result .text-\\[32px\\]").first().innerText().catch(() => "");
    await page.getByRole("button", { name: "여유", exact: true }).click();
    await page.locator("#jp-budget-result").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const afterStyle = await page.locator("#jp-budget-result .text-\\[32px\\]").first().innerText().catch(() => "");
    const daysBefore = await page.locator("#jp-budget-result ol > li").count();
    await page.selectOption("#jp-budget-result", { index: 0 }).catch(() => {});
    await page.selectOption("form select >> nth=0", "7").catch(() => {});
    await page.waitForTimeout(300);
    const daysAfter = await page.locator("#jp-budget-result ol > li").count();
    const yenText = await page.locator("#jp-budget-result").innerText();
    interaction = { costBefore: before, costAfterEasy: afterStyle, daysBefore, daysAfter, hasYen: /¥/.test(yenText) };
  }

  if (item.path === "/ko/jp/check/") {
    const before = await page.locator("section[aria-live] h2").first().innerText();
    await page.getByRole("button", { name: "그 외 국적", exact: true }).click();
    await page.waitForTimeout(200);
    const afterNat = await page.locator("section[aria-live] h2").first().innerText();
    await page.getByRole("button", { name: "대한민국", exact: true }).click();
    await page.getByText("일본에서 운전할 예정").click();
    await page.waitForTimeout(200);
    const driveText = await page.locator("section[aria-live]").innerText();
    interaction = { verdictBefore: before.slice(0, 60), verdictAfterOther: afterNat.slice(0, 60), driveNoteShown: driveText.includes("국제운전면허증") };
  }

  if (item.path === "/ko/jp/compare/") {
    const before = await page.locator(".overflow-hidden.rounded-\\[8px\\]").first().innerText();
    await page.selectOption("select >> nth=1", "osaka");
    await page.waitForTimeout(200);
    const after = await page.locator(".overflow-hidden.rounded-\\[8px\\]").first().innerText();
    interaction = { beforeHasKyoto: before.includes("교토"), afterHasOsaka: after.includes("오사카"), changed: before !== after };
  }

  if (item.path === "/ko/jp/checklist/") {
    await page.getByRole("button", { name: "가족", exact: true }).click();
    await page.waitForTimeout(200);
    const totalBefore = await page.locator('section[aria-live] li input[type="checkbox"]').count();
    await page.locator('section[aria-live] li input[type="checkbox"]').first().check();
    await page.waitForTimeout(200);
    const progress = await page.locator("section[aria-live] p.text-\\[22px\\]").innerText();
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(400);
    const progressAfterReload = await page.locator("section[aria-live] p.text-\\[22px\\]").innerText();
    interaction = { itemsWithFamily: totalBefore, progress, progressAfterReload, persisted: progress === progressAfterReload };
  }

  if (item.path === "/ko/jp/guide/" || item.path === "/ko/jp/") {
    const emerg = await page.locator("#emergency").innerText().catch(() => "");
    const assist = await page.locator("#field-assist").innerText().catch(() => "");
    interaction = {
      emergencyShows110: emerg.includes("110"),
      emergencyShows119: emerg.includes("119"),
      emergencyShowsConsular: emerg.includes("+82-2-3210-0404"),
      hasDolpiniButton: assist.includes("돌피니"),
      hasMomoseeLink: (await page.locator('#field-assist a[href*="chatdolpini.com/planner"]').count()) > 0,
      sourceNote: (await page.locator("#source-note-heading").count()) > 0,
    };
  }

  // 스크린샷(전체 페이지가 아닌 뷰포트 + 가이드/허브는 상단)
  await page.screenshot({ path: `${SHOT_DIR}/jp-${item.key.split(" ")[0]}-390.png`, fullPage: false });

  report.push({
    path: item.path,
    status: response ? response.status() : 0,
    ...metrics,
    linkChecks,
    brokenLinks: linkChecks.filter((l) => l.status !== 200),
    consoleErrors,
    pageErrors,
    interaction,
  });

  await context.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
