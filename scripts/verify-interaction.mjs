/**
 * 실제 브라우저 동작 확인 — 조건 변경·복사·체크리스트·테마·메뉴.
 * 정적 서버를 같은 프로세스에서 띄운다.
 */
import { chromium } from "playwright";
import { createServer } from "./serve.mjs";

const PORT = 4395;
const server = createServer();
await new Promise((resolve) => server.listen(PORT, resolve));

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  permissions: ["clipboard-read", "clipboard-write"],
  locale: "ko-KR",
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (err) => errors.push(String(err)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});

const checks = [];
const check = (name, pass, detail = "") => checks.push({ name, pass, detail });

await page.goto(`http://localhost:${PORT}/ko/`, { waitUntil: "networkidle" });

// 1) 도착지를 미국으로 바꾸면 1인 예상 경비가 바뀐다
const before = await page.locator('[data-testid="per-person"]').innerText();
await page.selectOption('select >> nth=1', "us");
await page.waitForTimeout(300);
const after = await page.locator('[data-testid="per-person"]').innerText();
check("도착지 변경 → 예상 경비 갱신", before !== after, `${before} → ${after}`);

// 2) 스타일 '여유'를 고르면 금액이 올라간다
const balanced = await page.locator('[data-testid="per-person"]').innerText();
await page.getByRole("button", { name: "여유", exact: true }).click();
await page.waitForTimeout(300);
const easy = await page.locator('[data-testid="per-person"]').innerText();
check("스타일 여유 → 금액 증가", balanced !== easy, `${balanced} → ${easy}`);

// 3) 조건이 새로고침 후에도 유지된다(localStorage)
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(300);
const persistedDest = await page.locator('select >> nth=1').inputValue();
check("조건 저장(localStorage)", persistedDest === "us", persistedDest);

// 4) 복사 버튼 → 클립보드에 마크다운 기호가 없다
await page.locator('button:has-text("정보 복사")').first().click();
await page.waitForTimeout(400);
const clip = await page.evaluate(() => navigator.clipboard.readText());
check("복사 = 순수 텍스트", !/[*_`#>|]/.test(clip) && clip.includes("https://"), clip.slice(0, 40).replace(/\n/g, " / "));

// 5) 체크리스트 체크 후 새로고침해도 유지
await page.locator('#checklist input[type="checkbox"]').first().check();
await page.waitForTimeout(200);
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(300);
const stillChecked = await page.locator('#checklist input[type="checkbox"]').first().isChecked();
check("체크리스트 유지", stillChecked);

// 6) 테마 전환 + 유지
await page.getByRole("button", { name: "화면 테마" }).click();
await page.waitForTimeout(250);
const theme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(250);
const themeAfter = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
check("다크 테마 전환·유지", theme === "dark" && themeAfter === "dark", `${theme} → ${themeAfter}`);

// 7) 모바일 메뉴 열기
await page.getByRole("button", { name: "메뉴" }).click();
await page.waitForTimeout(200);
const menuVisible = await page.getByRole("link", { name: "나라별 가이드" }).first().isVisible();
check("모바일 메뉴", menuVisible);

// 8) 나라 페이지 이동
await page.goto(`http://localhost:${PORT}/ko/jp/`, { waitUntil: "networkidle" });
const title = await page.locator("h1").first().innerText();
check("나라 페이지 렌더", title.includes("일본"), title);

// 9) 축제 탭 전환
await page.goto(`http://localhost:${PORT}/ko/events/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "캠핑장", exact: true }).click();
await page.waitForTimeout(200);
const campingText = await page.locator("main").innerText();
check("축제→캠핑 탭", campingText.includes("자라섬"));

// 10) 영문 페이지
await page.goto(`http://localhost:${PORT}/en/deals/`, { waitUntil: "networkidle" });
const enText = await page.locator("main").innerText();
check("영문 페이지", enText.includes("Partner offers"));

for (const row of checks) {
  console.log(`${row.pass ? "PASS" : "FAIL"}  ${row.name}${row.detail ? `  (${row.detail})` : ""}`);
}
if (errors.length) console.log("콘솔 오류:", errors.slice(0, 5));

await browser.close();
server.close();
process.exitCode = checks.every((row) => row.pass) ? 0 : 1;
