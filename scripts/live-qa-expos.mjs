import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

/**
 * 라이브(travel.bizaito.com) 전시회 가이드 390px QA + 스크린샷.
 * 외부 Travelpayouts Drive(emrldtp.com) 오류는 전 페이지 공통 기존 현상이라 따로 센다.
 */
const BASE = process.env.BASE || "https://travel.bizaito.com";
const EXEC =
  process.env.CHROME ||
  "/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const DIR = "/workspace/browser/expos-2027/live";
mkdirSync(DIR, { recursive: true });
const noise = (t) => /emrldtp\.com|config is not valid/i.test(t) || (/ERR_FAILED/.test(t) && /Failed to load resource/.test(t));

const PAGES = [
  { path: "/expos/", key: "hub", dark: true, shot: true },
  { path: "/expos/hotel-fair-2027/", key: "hotel", dark: true, shot: true },
  { path: "/expos/mypetfair-2027-ilsan/", key: "mypetfair", shot: true },
  { path: "/expos/korea-build-week-2027/", key: "koreabuild" },
  { path: "/expos/gwangju-baby-kids-fair-2027/", key: "gwangju" },
  { path: "/en/expos/hotel-fair-2027/", key: "hotel-en" },
  { path: "/festivals/", key: "regression-festivals" },
  { path: "/ko/jp/", key: "regression-ko-jp" },
];

const browser = await chromium.launch({ executablePath: EXEC });
const out = [];
for (const item of PAGES) {
  for (const mode of item.dark ? ["light", "dark"] : ["light"]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    if (mode === "dark") {
      await page.addInitScript(() => {
        try { localStorage.setItem("trip-theme", "dark"); } catch {}
      });
    }
    const errs = [];
    page.on("console", (m) => { if (m.type() === "error" && !noise(m.text())) errs.push(m.text().slice(0, 120)); });
    page.on("pageerror", (e) => errs.push("pageerror:" + String(e).slice(0, 120)));
    const resp = await page.goto(BASE + item.path, { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(500);
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 800) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(100);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    const m = await page.evaluate(() => {
      const doc = document.documentElement;
      const imgs = [...document.querySelectorAll("img")];
      const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).length;
      return {
        overflow: doc.scrollWidth - doc.clientWidth,
        broken,
        theme: doc.getAttribute("data-theme"),
        bg: getComputedStyle(document.body).backgroundColor,
        legal: document.body.innerText.includes("공식 주최측이 아닌 전시 정보 안내입니다."),
        request: document.body.innerText.includes("정보 수정·삭제 요청: support@bizaito.com"),
      };
    });
    if (item.shot && mode === "light") {
      await page.screenshot({ path: `${DIR}/${item.key}-light-390-top.png` });
      await page.screenshot({ path: `${DIR}/${item.key}-light-390-full.png`, fullPage: true });
    }
    if (item.shot && mode === "dark" && item.dark) {
      await page.screenshot({ path: `${DIR}/${item.key}-dark-390-top.png` });
    }
    out.push({ key: item.key, mode, status: resp?.status(), ...m, errs: errs.length });
    console.log(item.key.padEnd(20), mode.padEnd(5), "HTTP", resp?.status(), "overflow", m.overflow, "broken", m.broken, "theme", m.theme, "legal", m.legal ? "Y" : "N", "req", m.request ? "Y" : "N", "err1p", errs.length, m.bg);
    await ctx.close();
  }
}
await browser.close();
