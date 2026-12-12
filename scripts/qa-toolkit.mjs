import { chromium } from "playwright";

const BASE = process.env.BASE || "http://127.0.0.1:4411";
const EXEC = "/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath: EXEC });
const report = [];

for (const path of ["/ko/", "/en/", "/ko/deals/", "/en/deals/", "/ko/jp/"]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await page.goto(BASE + path, { waitUntil: "load" });
  await page.waitForTimeout(400);

  const m = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflow = doc.scrollWidth - doc.clientWidth;
    // 가로로 넘치는 요소 목록
    const wide = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > doc.clientWidth + 1 || r.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed") continue;
        wide.push({ tag: el.tagName.toLowerCase(), cls: (el.className || "").toString().slice(0, 60), left: Math.round(r.left), right: Math.round(r.right) });
      }
    }
    const kit = document.querySelector("#toolkit");
    const kitExt = kit ? Array.from(kit.querySelectorAll("a")).filter((a) => /^https:\/\//.test(a.getAttribute("href") || "")) : [];
    const kitRows = kitExt.length;
    const kitRel = kitExt.every((a) => /sponsored/.test(a.rel) && /nofollow/.test(a.rel) && /noopener/.test(a.rel));
    const badHrefs = kitExt
      .map((a) => a.getAttribute("href"))
      .filter((h) => !h.startsWith("https://tp.media/r?") || !h.includes("marker=820906"));
    const kitBox = kit ? kit.getBoundingClientRect() : null;
    const main = document.querySelector("main") || document.body;
    const last = main.lastElementChild ? main.lastElementChild.getBoundingClientRect() : null;
    const fixedBottom = Array.from(document.querySelectorAll("body *")).filter((el) => {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") return false;
      const r = el.getBoundingClientRect();
      return r.bottom > window.innerHeight - 4 && r.height > 20 && r.width > 100;
    }).map((el) => ({ cls: (el.className || "").toString().slice(0, 50), h: Math.round(el.getBoundingClientRect().height) }));
    return {
      overflow,
      wide: wide.slice(0, 6),
      kit: kitBox ? { h: Math.round(kitBox.height), rows: kitRows, relOk: kitRel, badHrefs: badHrefs.slice(0, 3) } : null,
      docHeight: doc.scrollHeight,
      lastBottomGap: last ? Math.round(window.innerHeight - (last.bottom % window.innerHeight)) : null,
      fixedBottom,
    };
  });

  report.push({ path, ...m });
  if (path === "/ko/") {
    const kit = await page.$("#toolkit");
    if (kit) await kit.screenshot({ path: "/workspace/browser/toolkit-ko-390.png" });
    await page.screenshot({ path: "/workspace/browser/home-390.png", fullPage: false });
  }
  await page.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
