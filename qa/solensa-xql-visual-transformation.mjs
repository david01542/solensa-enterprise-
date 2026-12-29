import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin = process.env.SOLENSA_VISUAL_ORIGIN ?? "http://localhost:3000";
const root = path.resolve("qa/screenshots/solensa-xql-visual-transformation");
const widths = [390, 768, 1440, 1920];
const internalRoutes = [
  ["about", "/about/"],
  ["services", "/services/"],
  ["service-detail", "/services/software-development/api-development/"],
  ["industry", "/industries/professional-services/"],
  ["business-division", "/businesses/software-development/"],
  ["projects", "/projects/"],
  ["project-scenario", "/projects/connected-enterprise-workflows/"],
  ["technology", "/technology/"],
  ["research", "/research/"],
  ["leadership", "/leadership/"],
  ["insights", "/insights/"],
  ["careers", "/careers/"],
  ["contact", "/contact/"],
];

const mode = process.argv[2];
if (!new Set(["before", "after"]).has(mode)) {
  throw new Error("Usage: node qa/solensa-xql-visual-transformation.mjs before|after");
}
const outputDir = path.join(root, mode);
await fs.mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: width < 800 ? 844 : 1000 }, reducedMotion: "reduce" });
    await context.addCookies([
      { name: "solensa-newsletter-dismissed", value: "1", domain: "localhost", path: "/", expires: Math.floor(Date.now() / 1000) + 3600, httpOnly: false, secure: false, sameSite: "Lax" },
      { name: "solensa-cookie-preferences", value: encodeURIComponent(JSON.stringify({ analytics: false, functional: true, marketing: false })), domain: "localhost", path: "/", expires: Math.floor(Date.now() / 1000) + 3600, httpOnly: false, secure: false, sameSite: "Lax" },
    ]);
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.goto(origin, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const reject = page.getByRole("button", { name: /reject non-essential/i });
    if (await reject.isVisible().catch(() => false)) await reject.click();
    await page.screenshot({ path: path.join(outputDir, `home-${width}.png`), fullPage: true, animations: "disabled" });

    const header = page.locator(".site-header");
    if (width >= 1200) {
      const navTrigger = header.getByRole("button", { name: "Services" }).first();
      await navTrigger.click();
    } else {
      await header.getByRole("button", { name: "Open menu" }).click();
    }
    await page.screenshot({ path: path.join(outputDir, `navigation-${width}.png`), animations: "disabled" });
    if (width >= 1200) {
      await page.keyboard.press("Escape");
      await page.mouse.move(0, Math.max(0, (width < 800 ? 844 : 1000) - 4));
    } else {
      await header.getByRole("button", { name: "Close menu" }).click();
    }

    const sections = page.locator("main > section");
    const sectionCount = await sections.count();
    for (const index of [1, 2, 3, 4, 5, 6, 7, sectionCount - 2]) {
      if (index < 1 || index >= sectionCount) continue;
      await sections.nth(index).screenshot({ path: path.join(outputDir, `home-section-${String(index).padStart(2, "0")}-${width}.png`), animations: "disabled" });
    }

    for (const [name, route] of internalRoutes) {
      const response = await page.goto(new URL(route, origin).toString(), { waitUntil: "networkidle" });
      await page.screenshot({ path: path.join(outputDir, `${name}-${width}.png`), fullPage: true, animations: "disabled" });
      const metrics = await page.evaluate(() => ({
        h1: document.querySelector("h1")?.textContent?.trim() ?? null,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      results.push({ mode, width, route, status: response?.status(), ...metrics, pageErrors: [...pageErrors] });
      pageErrors.length = 0;
    }
    await context.close();
  }
} finally {
  await browser.close();
}

await fs.writeFile(path.join(root, `${mode}-metrics.json`), `${JSON.stringify(results, null, 2)}\n`);
console.log(JSON.stringify({ mode, routeViewportChecks: results.length, screenshots: (await fs.readdir(outputDir)).length, errors: results.filter((row) => row.status !== 200 || row.overflow || row.pageErrors.length), outputDir }, null, 2));
