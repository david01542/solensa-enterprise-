import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const output = path.resolve("qa/screenshots/solensa-redesign-2026-12-14/after");
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const results = [];
try {
  for (const width of [390, 768, 1440, 1920]) {
    const page = await browser.newPage({ viewport: { width, height: width < 800 ? 844 : 1000 }, reducedMotion: "reduce" });
    const response = await page.goto("http://localhost:3000/services/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(350);
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    await page.screenshot({ path: path.join(output, `services-${width}.png`), fullPage: true, animations: "disabled" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    results.push({ width, status: response?.status(), overflow });
    console.log(`${width}px: HTTP ${response?.status()}, horizontal overflow ${overflow ? "yes" : "no"}`);
    await page.close();
  }
} finally {
  await browser.close();
}
await fs.writeFile(path.join(output, "services-metrics.json"), `${JSON.stringify(results, null, 2)}\n`);
