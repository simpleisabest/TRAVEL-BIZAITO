import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

/**
 * 📍 고밀집 핫플 2차(/hubs/ · /parks/ · /campus/) 390×844(라이트/다크) + 1280 실브라우저 QA.
 *  - 가로 넘침 0px · 깨진 이미지 0 · 자사 콘솔 오류 0 · 법적 안전선 4종 · 공유 버튼
 *  - 기존 라우트(/festivals/, /expos/, /ko/jp/, /ko/events/, /ko/radar/, /blog/) 회귀 확인
 *  - 스크린샷: /workspace/browser/hotspots-part2-2027/
 *
 *  node scripts/qa-hotspots.mjs   (out/ 정적 서버가 8899에서 떠 있어야 함)
 */
const BASE = process.env.BASE || "http://127.0.0.1:8899";
const EXEC =
  process.env.CHROME ||
  "/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const SHOT_DIR = "/workspace/browser/hotspots-part2-2027";
mkdirSync(SHOT_DIR, { recursive: true });

const isThirdPartyNoise = (text) =>
  /emrldtp\.com|config is not valid/i.test(text) || (/ERR_FAILED/.test(text) && /Failed to load resource/.test(text));

const SECTION = process.env.QA_SECTION || "1";
const ALL_PAGES = [
  { path: "/hubs/", key: "hubs-hub", shot: true, legal: true },
  { path: "/parks/", key: "parks-hub", shot: true, legal: true },
  { path: "/campus/", key: "campus-hub", shot: true, legal: true },
  { path: "/hubs/seoul-station/", key: "hubs-seoul", shot: true, legal: true },
  { path: "/hubs/incheon-airport-t2/", key: "hubs-t2", legal: true },
  { path: "/hubs/busan-port-terminal/", key: "hubs-busanport", legal: true },
  { path: "/parks/seoraksan/", key: "parks-seorak", legal: true },
  { path: "/parks/haeundae-beach/", key: "parks-haeundae", legal: true },
  { path: "/parks/yongpyong-resort/", key: "parks-yongpyong", legal: true },
  { path: "/campus/snuh/", key: "campus-snuh", shot: true, legal: true },
  { path: "/campus/amc/", key: "campus-amc", legal: true },
  { path: "/campus/snu-gwanak/", key: "campus-snu", legal: true },
  { path: "/en/hubs/", key: "hubs-hub-en" },
  { path: "/en/parks/", key: "parks-hub-en" },
  { path: "/en/campus/", key: "campus-hub-en" },
  { path: "/en/hubs/seoul-station/", key: "hubs-detail-en" },
  { path: "/en/parks/seoraksan/", key: "parks-detail-en" },
  { path: "/en/campus/snuh/", key: "campus-detail-en" },
  { path: "/festivals/", key: "regression-festivals" },
  { path: "/expos/", key: "regression-expos" },
  { path: "/markets/", key: "regression-markets" },
  { path: "/hotspots/", key: "regression-hotspots" },
  { path: "/venues/", key: "regression-venues" },
  { path: "/ko/jp/", key: "regression-ko-jp" },
  { path: "/ko/events/", key: "regression-events" },
  { path: "/ko/radar/", key: "regression-radar" },
  { path: "/blog/", key: "regression-blog" },
];
const SECTION_KEYS = {
  "1": ["hubs-hub", "parks-hub", "campus-hub", "hubs-seoul"],
  "2": ["hubs-t2", "hubs-busanport", "parks-seorak", "parks-haeundae"],
  "3": ["parks-yongpyong", "campus-snuh", "campus-amc", "campus-snu"],
  "4": ["hubs-hub-en", "parks-hub-en", "campus-hub-en", "hubs-detail-en", "parks-detail-en", "campus-detail-en"],
  "5": ["regression-festivals", "regression-expos", "regression-markets", "regression-hotspots", "regression-venues", "regression-ko-jp", "regression-events", "regression-radar", "regression-blog"],
};
const PAGES = ALL_PAGES.filter((p) => SECTION_KEYS[SECTION].includes(p.key));

const browser = await chromium.launch({ executablePath: EXEC });
const report = [];
const t0 = Date.now();

async function audit(page, path, opts) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 180));
  });
  page.on("pageerror", (err) => pageErrors.push(String(err).slice(0, 180)));
  page.on("requestfailed", (req) => failedRequests.push(req.url().slice(0, 120)));

  const resp = await page.goto(BASE + path, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(400);

  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);

  const m = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflow = doc.scrollWidth - doc.clientWidth;
    const wide = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > doc.clientWidth + 1 || r.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed") continue;
        wide.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").slice(0, 50), right: Math.round(r.right) });
      }
    }
    const imgs = [...document.querySelectorAll("img")];
    const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"));
    const placeImgs = imgs.filter((i) => (i.getAttribute("src") || "").startsWith("/hotspots/"));
    const brokenPlace = placeImgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"));
    const text = document.body.innerText;
    const stickyP = [...document.querySelectorAll("p")].find((p) => p.textContent?.includes("공식 운영기관이 아닌 방문 정보 안내입니다."));
    const stickyTop = stickyP ? Math.round(stickyP.getBoundingClientRect().top) : -1;
    return {
      title: document.title,
      h1: document.querySelectorAll("h1").length,
      overflow,
      wide: wide.slice(0, 5),
      imgCount: imgs.length,
      placeImgCount: placeImgs.length,
      broken: broken.slice(0, 6),
      brokenCount: broken.length,
      brokenPlace,
      lang: doc.lang,
      theme: doc.getAttribute("data-theme"),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
      description: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
      hasLegal: text.includes("공식 운영기관이 아닌 방문 정보 안내입니다."),
      hasCheck: text.includes("방문 전 공식 안내를 꼭 확인해 주세요."),
      hasRequest: text.includes("정보 수정·삭제 요청: support@bizaito.com"),
      hasLangLine: text.includes("전 세계 언어 지원 · 엔진 탑재"),
      hasForbidden: /pf\.kakao|010[-\s.]?\d{3,4}[-\s.]?\d{4}|카카오톡|dolphiny|안내봇/i.test(document.documentElement.innerHTML),
      sharedBtn: !!document.querySelector('button[aria-label="공유"], button[aria-label="Share"]'),
      bodyBg: getComputedStyle(document.body).backgroundColor,
      stickyTop,
      docHeight: doc.scrollHeight,
      jsonLd: document.querySelectorAll('script[type="application/ld+json"]').length,
      h1Text: document.querySelector("h1")?.textContent?.trim().slice(0, 60) || "",
    };
  });
  const firstPartyErrors = consoleErrors.filter((e) => !isThirdPartyNoise(e));
  const thirdPartyErrors = consoleErrors.filter((e) => isThirdPartyNoise(e));
  m.status = resp?.status();
  return {
    key: opts.key,
    path,
    ...m,
    consoleErrors,
    firstPartyErrors,
    thirdPartyErrors,
    pageErrors,
    failedFirstParty: failedRequests.filter((u) => !u.includes("emrldtp.com")).slice(0, 4),
  };
}

for (const item of PAGES) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const r = await audit(page, item.path, item);
  if (item.shot) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${SHOT_DIR}/${item.key}-light-390-top.png` });
    await page.screenshot({ path: `${SHOT_DIR}/${item.key}-light-390-full.png`, fullPage: true });
  }
  report.push(r);
  console.log("done", r.key, "overflow", r.overflow, "err1p", r.firstPartyErrors.length, "ms", Date.now() - t0);
  await context.close();

  if (item.legal) {
    const ctx2 = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const p2 = await ctx2.newPage();
    await p2.addInitScript(() => {
      try {
        localStorage.setItem("trip-theme", "dark");
      } catch {}
    });
    const r2 = await audit(p2, item.path, { key: item.key + "-dark" });
    if (item.shot) {
      await p2.evaluate(() => window.scrollTo(0, 0));
      await p2.screenshot({ path: `${SHOT_DIR}/${item.key}-dark-390-top.png` });
      await p2.screenshot({ path: `${SHOT_DIR}/${item.key}-dark-390-full.png`, fullPage: true });
    }
    report.push(r2);
    console.log("done", r2.key, "overflow", r2.overflow, "err1p", r2.firstPartyErrors.length, "ms", Date.now() - t0);
    await ctx2.close();
  }
}

// filter interaction on the three hubs
for (const test of SECTION === "1" ? [
  { path: "/hubs/", key: "filter-hubs", region: /^서울/, regionCount: 4, type: /^공항/, typeCount: 2, search: "부산", searchCount: 2 },
  { path: "/parks/", key: "filter-parks", region: /^강원/, regionCount: 4, type: /^국립공원/, typeCount: 5, search: "제주", searchCount: 2 },
  { path: "/campus/", key: "filter-campus", region: /^서울/, regionCount: 9, type: /^종합병원/, typeCount: 6, search: "대전", searchCount: 1 },
] : []) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !isThirdPartyNoise(m.text())) errs.push(m.text().slice(0, 120));
  });
  await page.goto(BASE + test.path, { waitUntil: "load" });
  const cat = test.path.split("/")[1];
  const sel = `ul li a[href^='/${cat}/']`;
  const all = await page.locator(sel).count();
  const regionGroup = page.getByRole("group", { name: "지역 선택" });
  await regionGroup.getByRole("button", { name: test.region }).click();
  await page.waitForTimeout(150);
  const regionCount = await page.locator(sel).count();
  await regionGroup.getByRole("button", { name: /^전체 지역/ }).click();
  const typeGroup = page.getByRole("group", { name: "시설 유형 선택, 시장 유형 선택, 거리 유형 선택" });
  // exact aria label differs per hub — pick any second group
  const groups = page.locator("[role='group']");
  await groups.nth(1).getByRole("button", { name: test.type }).click();
  await page.waitForTimeout(150);
  const typeCount = await page.locator(sel).count();
  await groups.nth(1).getByRole("button", { name: /^전체 유형/ }).click();
  await page.locator('input[type="search"]').fill(test.search);
  await page.waitForTimeout(250);
  const searched = await page.locator(sel).count();
  await page.locator('input[type="search"]').fill("없는장소이름");
  await page.waitForTimeout(200);
  const empty = await page.locator(sel).count();
  const overflowAfter = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const typeGroupName = await groups.nth(1).getAttribute("aria-label");
  report.push({
    key: test.key,
    all,
    regionCount,
    typeCount,
    searched,
    empty,
    typeGroupName,
    overflowAfter,
    errs,
  });
  await ctx.close();
}

// desktop screenshots
if (SECTION === "1") {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const out = {};
  for (const p of ["/hubs/", "/parks/", "/campus/", "/hubs/seoul-station/", "/campus/snuh/"]) {
    await page.goto(BASE + p, { waitUntil: "load" });
    await page.waitForTimeout(500);
    const name = p.replace(/^\/|\/$/g, "").replace(/\//g, "-");
    await page.screenshot({ path: `${SHOT_DIR}/${name}-light-1280-top.png` });
    out[p] = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  }
  report.push({ key: "desktop-1280", overflow: out });
  await ctx.close();
}

await browser.close();
writeFileSync(`/workspace/work/hotspots-part2-2027/qa-report-${SECTION}.json`, JSON.stringify(report, null, 1));
for (const r of report) {
  if (r.key.startsWith("filter-") || r.key === "desktop-1280") {
    console.log(JSON.stringify(r));
    continue;
  }
  console.log(
    [
      r.key.padEnd(24),
      "HTTP", r.status,
      "overflow", r.overflow,
      "wide", r.wide.length,
      "placeImgs", r.placeImgCount,
      "brokenPlace", r.brokenPlace.length,
      "brokenAll", r.brokenCount,
      "h1", r.h1,
      "err1p", r.firstPartyErrors.length,
      "err3p", r.thirdPartyErrors.length,
      "pageErr", r.pageErrors.length,
      "legal", r.hasLegal ? "Y" : "N",
      "check", r.hasCheck ? "Y" : "N",
      "req", r.hasRequest ? "Y" : "N",
      "langLine", r.hasLangLine ? "Y" : "N",
      "forbidden", r.hasForbidden ? "FOUND" : "0",
      "share", r.sharedBtn ? "Y" : "N",
      "stickyTop", r.stickyTop,
      "theme", r.theme,
      "bg", r.bodyBg,
      "jsonLd", r.jsonLd,
    ].join(" ")
  );
}
