/**
 * 계산기 동작 확인 — 390px에서 목적지·숙박일수·스타일을 바꿔 결과가 실제로 갱신되는지 본다.
 *   node scripts/qa-calc-i18n.mjs https://travel.bizaito.com/de/
 */
import { chromium } from "playwright";

const urls = process.argv.slice(2);
const browser = await chromium.launch();
for (const url of urls) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  const read = () => page.locator(".frb-result-value").first().innerText();
  const before = await read();
  const options = await page.locator("#l10n-dest option").allInnerTexts();
  await page.selectOption("#l10n-dest", { index: options.length - 1 });
  await page.fill("#l10n-nights", "12");
  const buttons = page.locator(".frb-styles button");
  await buttons.nth(0).click();
  await page.waitForTimeout(200);
  const after = await read();
  const btnPressed = await buttons.nth(0).getAttribute("aria-pressed");
  console.log(`${url}\n   destinations=${options.length} before=${before} after=${after} changed=${before !== after} pressed=${btnPressed}`);
  await context.close();
}
await browser.close();
