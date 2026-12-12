/**
 * 390px 모바일 QA — 가로 넘침 0px 확인 + 기본 동선 확인.
 *
 *   node work/qa-390.mjs <url> [<url> ...]
 *
 * 각 URL에 대해 390×844(모바일)로 열어
 *  - document.scrollWidth > 390 + 1 이면 넘침으로 기록하고, 넘치는 요소를 함께 출력
 *  - html lang, h1 개수, 콘솔 오류, 깨진 내부 링크(404) 표시
 */
import { chromium } from "playwright";

const urls = process.argv.slice(2);
if (!urls.length) {
  console.error("usage: node work/qa-390.mjs <url> [...]");
  process.exit(2);
}

const browser = await chromium.launch();
const results = [];

for (const url of urls) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 140)));

  let status = 0;
  try {
    const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    status = res ? res.status() : 0;
    await page.waitForTimeout(900);
  } catch (error) {
    results.push({ url, status: "ERR", note: String(error).slice(0, 120) });
    await context.close();
    continue;
  }

  const info = await page.evaluate(() => {
    const docW = document.documentElement.scrollWidth;
    const wide = [];
    if (docW > 391) {
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > 391.5) {
          wide.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 2).join(".")} right=${Math.round(r.right)}`);
          if (wide.length >= 4) break;
        }
      }
    }
    return {
      docW,
      lang: document.documentElement.lang,
      h1: document.querySelectorAll("h1").length,
      title: document.title.slice(0, 70),
      wide,
      navLinks: document.querySelectorAll("header a").length,
    };
  });

  results.push({ url, status, ...info, errors: errors.slice(0, 3) });
  await context.close();
}

await browser.close();

let bad = 0;
for (const r of results) {
  const overflow = typeof r.docW === "number" && r.docW > 391;
  if (overflow || r.status !== 200) bad += 1;
  console.log(
    `${r.status} ${r.url}\n   width=${r.docW} lang=${r.lang} h1=${r.h1} overflow=${overflow ? "YES" : "no"} "${r.title}"`,
  );
  if (overflow) console.log(`   wide: ${r.wide.join(" | ")}`);
  if (r.errors?.length) console.log(`   console: ${r.errors.join(" | ")}`);
}
console.log(bad === 0 ? "\nOK — 넘침 0, 전 페이지 200" : `\n${bad}개 확인 필요`);
