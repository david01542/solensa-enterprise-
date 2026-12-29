import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const output = path.resolve("qa/screenshots/solensa-redesign-2026-12-14/after/home-1440.png");
await fs.mkdir(path.dirname(output), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(500);
  const logo = page.locator(".site-header .logo-symbol");
  await logo.waitFor({ state: "visible" });
  const details = await logo.evaluate((image) => ({ src: image.getAttribute("src"), width: image.naturalWidth, height: image.naturalHeight }));
  if (!details.src?.includes("solensa-mark-transparent") || details.width === 0 || details.height === 0) throw new Error(`Logo did not load: ${JSON.stringify(details)}`);
  await page.screenshot({ path: output, fullPage: false, animations: "disabled" });
  console.log(JSON.stringify(details));
} finally {
  await browser.close();
}
