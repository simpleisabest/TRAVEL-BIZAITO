/**
 * 모바일(390×844)·데스크톱 스크린샷.
 * 정적 서버를 같은 프로세스에서 띄우고, 페이지별 라이트/다크를 찍은 뒤 닫는다.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { createServer } from "./serve.mjs";

const PORT = 4391;
const OUT = new URL("../.work/shots/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const server = createServer();
await new Promise((resolve) => server.listen(PORT, resolve));

const browser = await chromium.launch();
const shots = [
  { name: "home-mobile", path: "/ko/", width: 390, height: 844, full: true },
  { name: "home-mobile-dark", path: "/ko/", width: 390, height: 844, full: true, dark: true },
  { name: "home-desktop", path: "/ko/", width: 1440, height: 1000, full: true },
  { name: "guides-mobile", path: "/ko/guides/", width: 390, height: 844, full: true },
  { name: "country-mobile", path: "/ko/jp/", width: 390, height: 844, full: true },
  { name: "country-desktop", path: "/ko/jp/", width: 1440, height: 1000, full: false },
  { name: "deals-mobile", path: "/ko/deals/", width: 390, height: 844, full: true },
  { name: "events-mobile", path: "/ko/events/", width: 390, height: 844, full: true },
  { name: "blog-mobile", path: "/blog/", width: 390, height: 844, full: true },
  { name: "post-desktop", path: "/blog/japan-3nights-budget/", width: 1440, height: 1000, full: false },
  { name: "login-mobile", path: "/login/", width: 390, height: 844, full: true },
  { name: "en-mobile", path: "/en/", width: 390, height: 844, full: false },
  { name: "country-dark", path: "/ko/fr/", width: 390, height: 844, full: true, dark: true },
  { name: "deals-dark", path: "/ko/deals/", width: 390, height: 844, full: true, dark: true },
  { name: "kr-mobile", path: "/ko/kr/", width: 390, height: 844, full: true },
];

for (const shot of shots) {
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
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  const res = await page.goto(`http://localhost:${PORT}${shot.path}`, { waitUntil: "networkidle" });
  // lazy 이미지를 모두 즉시 로드로 바꾸고, 실제 디코드까지 기다린다(스크린샷 누락 방지)
  await page.evaluate(async () => {
    document.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      img.decoding = "sync";
    });
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      Array.from(document.images).map((img) => (img.complete ? Promise.resolve() : img.decode().catch(() => {}))),
    );
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}${shot.name}.png`, fullPage: shot.full });
  console.log(`${shot.name}: ${res?.status()} ${errors.length ? "ERR " + errors.slice(0, 3).join(" | ") : "ok"}`);
  await context.close();
}

await browser.close();
server.close();
