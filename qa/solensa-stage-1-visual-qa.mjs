import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4178";
const outputDir = path.resolve("qa/screenshots/solensa-stage-1");
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1000 },
];
const routes = [
  ["corporate", "/about/"],
  ["services-directory", "/services/"],
  ["service-detail", "/services/software-development/api-development/"],
  ["industry", "/industries/professional-services/"],
  ["project-directory", "/projects/"],
  ["project-scenario", "/projects/connected-enterprise-workflows/"],
  ["research", "/research/"],
  ["editorial", "/insights/"],
  ["contact", "/contact/"],
];

await fs.mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${origin}/about/`, { waitUntil: "networkidle" });
    const rejectCookies = page.getByRole("button", { name: /reject non-essential/i });
    if (await rejectCookies.isVisible().catch(() => false)) await rejectCookies.click();

    for (const [name, route] of routes) {
      errors.length = 0;
      const response = await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
      await page.screenshot({ path: path.join(outputDir, `${name}-${viewport.width}.png`) });
      const metrics = await page.evaluate(() => {
        const main = document.querySelector("main");
        const title = document.querySelector("h1");
        const button = document.querySelector(".site-button-primary, .site-button-secondary");
        const card = document.querySelector(".site-basic-card, .foundation-card, .editorial-card-shadow, .service-directory-card");
        const rect = main?.getBoundingClientRect();
        return {
          title: title?.textContent?.trim() ?? null,
          overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          mainWidth: rect ? Math.round(rect.width) : null,
          headingFont: title ? getComputedStyle(title).fontFamily : null,
          buttonHeight: button ? Math.round(button.getBoundingClientRect().height) : null,
          cardRadius: card ? getComputedStyle(card).borderRadius : null,
          reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
        };
      });
      results.push({ name, route, viewport: viewport.width, status: response?.status(), errors, ...metrics });
    }
    await context.close();
  }
} finally {
  await browser.close();
}

await fs.writeFile("qa/solensa-stage-1-visual-results.json", `${JSON.stringify(results, null, 2)}\n`);
console.log(JSON.stringify({ screenshots: results.length, failures: results.filter((item) => item.status !== 200 || item.overflowX || item.errors.length), outputDir }, null, 2));
