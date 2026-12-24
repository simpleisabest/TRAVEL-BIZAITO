import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

/**
 * 라이브(travel.bizaito.com) 고밀집 핫플 1차(/markets/ · /hotspots/ · /venues/) 390px QA + 스크린샷.
 * 외부 Travelpayouts Drive(emrldtp.com) 오류는 전 페이지 공통 기존 현상이라 따로 센다.
 */
const BASE = process.env.BASE || "https://travel.bizaito.com";
const EXEC =
  process.env.CHROME ||
  "/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const DIR = "/workspace/browser/hotspots-part2-2027/live";
mkdirSync(DIR, { recursive: true });
const noise = (t) => /emrldtp\.com|config is not valid/i.test(t) || (/ERR_FAILED/.test(t) && /Failed to load resource/.test(t));

const PAGES = [
  { path: "/hubs/", key: "hubs-hub", dark: true, shot: true },
  { path: "/parks/", key: "parks-hub", dark: true, shot: true },
  { path: "/campus/", key: "campus-hub", dark: true, shot: true },
  { path: "/hubs/seoul-station/", key: "hubs-detail", dark: true, shot: true },
  { path: "/hubs/incheon-airport-t2/", key: "hubs-t2", shot: true },
  { path: "/parks/seoraksan/", key: "parks-detail", shot: true },
  { path: "/parks/haeundae-beach/", key: "parks-haeundae", shot: true },
  { path: "/campus/snuh/", key: "campus-detail", dark: true, shot: true },
  { path: "/campus/amc/", key: "campus-amc", shot: true },
  { path: "/en/hubs/seoul-station/", key: "hubs-detail-en" },
  { path: "/en/campus/snuh/", key: "campus-detail-en" },
  { path: "/markets/", key: "regression-markets" },
  { path: "/festivals/", key: "regression-festivals" },
  { path: "/expos/", key: "regression-expos" },
  { path: "/ko/jp/", key: "regression-ko-jp" },
  { path: "/ko/events/", key: "regression-events" },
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
        legal: document.body.innerText.includes("공식 운영기관이 아닌 방문 정보 안내입니다."),
        check: document.body.innerText.includes("방문 전 공식 안내를 꼭 확인해 주세요."),
        request: document.body.innerText.includes("정보 수정·삭제 요청: support@bizaito.com"),
        forbidden: /pf\.kakao|010[-\s.]?\d{3,4}[-\s.]?\d{4}|카카오톡|dolphiny|안내봇/i.test(document.documentElement.innerHTML),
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
    console.log(item.key.padEnd(20), mode.padEnd(5), "HTTP", resp?.status(), "overflow", m.overflow, "broken", m.broken, "theme", m.theme, "legal", m.legal ? "Y" : "N", "check", m.check ? "Y" : "N", "req", m.request ? "Y" : "N", "forbidden", m.forbidden ? "FOUND" : "0", "err1p", errs.length, m.bg);
    await ctx.close();
  }
}
await browser.close();
