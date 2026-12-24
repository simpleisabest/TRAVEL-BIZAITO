import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

/**
 * 🏢 전국 주요 전시회·박람회 가이드 390×844(라이트/다크) + 1280 실브라우저 QA.
 *  - 가로 넘침 0px · 깨진 이미지 0 · 자사 콘솔 오류 0 · 법적 안전선 4종 · 공유 버튼
 *  - 기존 라우트(/festivals/, /ko/jp/, /ko/events/, /ko/radar/, /blog/) 회귀 확인
 *  - 스크린샷: /workspace/browser/expos-2027/
 *
 *  주의: 외부 Travelpayouts Drive 스크립트(emrldtp.com)는 기존 루트 레이아웃에 들어 있어
 *  이 환경(로컬·헤드리스)에서 CORS 403 오류 3줄을 전 페이지 공통으로 만든다.
 *  아래 `isThirdPartyNoise` 로 분리해 세고, 자사 콘솔 오류만 0으로 판정한다.
 *
 *   node scripts/qa-expos.mjs   (out/ 정적 서버가 8899에서 떠 있어야 함)
 */
const BASE = process.env.BASE || "http://127.0.0.1:8899";
const EXEC =
  process.env.CHROME ||
  "/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const SHOT_DIR = "/workspace/browser/expos-2027";
mkdirSync(SHOT_DIR, { recursive: true });

const isThirdPartyNoise = (text) =>
  /emrldtp\.com|config is not valid/i.test(text) || (/ERR_FAILED/.test(text) && /Failed to load resource/.test(text));

const PAGES = [
  { path: "/expos/", key: "hub", shot: true, legal: true },
  { path: "/expos/hotel-fair-2027/", key: "hotel", shot: true, legal: true },
  { path: "/expos/mypetfair-2027-ilsan/", key: "mypetfair", legal: true },
  { path: "/expos/korea-build-week-2027/", key: "koreabuild", legal: true },
  { path: "/expos/trend-beauty-festa-2027/", key: "tbf", legal: true },
  { path: "/expos/gwangju-baby-kids-fair-2027/", key: "gwangju", legal: true },
  { path: "/expos/kpet-fair-daejeon-2027/", key: "kpet", legal: true },
  { path: "/expos/daejeon-mom-baby-fair-2027/", key: "daejeonbaby", legal: true },
  { path: "/en/expos/", key: "hub-en" },
  { path: "/en/expos/hotel-fair-2027/", key: "hotel-en" },
  { path: "/festivals/", key: "regression-festivals" },
  { path: "/ko/jp/", key: "regression-ko-jp" },
  { path: "/ko/events/", key: "regression-events" },
  { path: "/ko/radar/", key: "regression-radar" },
  { path: "/blog/", key: "regression-blog" },
];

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

  // lazy 이미지까지 모두 불러오도록 화면을 끝까지 훑고 다시 올라온다.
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
    const expoImgs = imgs.filter((i) => (i.getAttribute("src") || "").startsWith("/expos/"));
    const brokenExpo = expoImgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"));
    const text = document.body.innerText;
    const stickyP = [...document.querySelectorAll("p")].find((p) => p.textContent?.includes("공식 주최측이 아닌 전시 정보 안내입니다."));
    const stickyTop = stickyP ? Math.round(stickyP.getBoundingClientRect().top) : -1;
    return {
      title: document.title,
      h1: document.querySelectorAll("h1").length,
      overflow,
      wide: wide.slice(0, 5),
      imgCount: imgs.length,
      expoImgCount: expoImgs.length,
      broken: broken.slice(0, 6),
      brokenCount: broken.length,
      brokenExpo,
      lang: doc.lang,
      theme: doc.getAttribute("data-theme"),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
      hasLegal: text.includes("공식 주최측이 아닌 전시 정보 안내입니다."),
      hasCheck: text.includes("방문 전 주최측 공식 안내를 꼭 확인해 주세요."),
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

// filter interaction on hub
{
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
  await page.goto(BASE + "/expos/", { waitUntil: "load" });
  const all = await page.locator("ul li a[href^='/expos/']").count();
  const venueGroup = page.getByRole("group", { name: "전시장 선택" });
  const monthGroup = page.getByRole("group", { name: "개최 월 선택" });
  await venueGroup.getByRole("button", { name: /^킨텍스/ }).click();
  await page.waitForTimeout(150);
  const kintex = await page.locator("ul li a[href^='/expos/']").count();
  await venueGroup.getByRole("button", { name: /^전체 전시장/ }).click();
  await monthGroup.getByRole("button", { name: /^2월/ }).click();
  await page.waitForTimeout(150);
  const feb = await page.locator("ul li a[href^='/expos/']").count();
  await monthGroup.getByRole("button", { name: /^전체/ }).click();
  await page.locator('input[type="search"]').fill("호텔");
  await page.waitForTimeout(250);
  const searched = await page.locator("ul li a[href^='/expos/']").count();
  await page.locator('input[type="search"]').fill("");
  await venueGroup.getByRole("button", { name: /^대전컨벤션센터/ }).click();
  await page.waitForTimeout(150);
  const dcc = await page.locator("ul li a[href^='/expos/']").count();
  await page.locator('input[type="search"]').fill("없는전시회이름");
  await page.waitForTimeout(200);
  const empty = await page.locator("ul li a[href^='/expos/']").count();
  const overflowAfter = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  report.push({ key: "filter-interaction", all, kintex, feb, searched, dcc, empty, overflowAfter, errs });
  await ctx.close();
}

// desktop screenshots
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(BASE + "/expos/hotel-fair-2027/", { waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${SHOT_DIR}/hotel-light-1280-top.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.goto(BASE + "/expos/", { waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${SHOT_DIR}/hub-light-1280-top.png` });
  const overflowHub = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  report.push({ key: "desktop-1280", overflow, overflowHub });
  await ctx.close();
}

await browser.close();
writeFileSync("/workspace/work/expos-2027/qa-report.json", JSON.stringify(report, null, 1));
for (const r of report) {
  if (r.key === "filter-interaction" || r.key === "desktop-1280") {
    console.log(JSON.stringify(r));
    continue;
  }
  console.log(
    [
      r.key.padEnd(22),
      "HTTP", r.status,
      "overflow", r.overflow,
      "wide", r.wide.length,
      "expoImgs", r.expoImgCount,
      "brokenExpo", r.brokenExpo.length,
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
