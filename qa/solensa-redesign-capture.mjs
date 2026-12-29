import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const mode = process.argv[2];
if (!new Set(["before", "after"]).has(mode)) {
  throw new Error("Usage: node qa/solensa-redesign-capture.mjs before|after");
}

const origin = process.env.SOLENSA_VISUAL_ORIGIN ?? "http://localhost:3000";
const root = path.resolve("qa/screenshots/solensa-redesign-2026-12-14", mode);
const viewports = [390, 768, 1440, 1920];
const routes = [
  ["home", "/"],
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
  ["article", "/insights/applied-ai-in-business/"],
  ["careers", "/careers/"],
  ["contact", "/contact/"],
];

await fs.mkdir(root, { recursive: true });
const browser = await chromium.launch();
const results = [];

try {
  for (const width of viewports) {
    const height = width < 800 ? 844 : 1000;
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    await context.addCookies([
      {
        name: "solensa-newsletter-dismissed",
        value: "1",
        domain: "localhost",
        path: "/",
        expires: Math.floor(Date.now() / 1000) + 3600,
        httpOnly: false,
        secure: false,
        sameSite: "Lax",
      },
      {
        name: "solensa-cookie-preferences",
        value: encodeURIComponent(JSON.stringify({ analytics: false, functional: true, marketing: false })),
        domain: "localhost",
        path: "/",
        expires: Math.floor(Date.now() / 1000) + 3600,
        httpOnly: false,
        secure: false,
        sameSite: "Lax",
      },
    ]);
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    for (const [name, route] of routes) {
      const response = await page.goto(new URL(route, origin).toString(), { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(350);
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      const reject = page.getByRole("button", { name: /reject non-essential/i });
      if (await reject.isVisible().catch(() => false)) await reject.click();
      await page.evaluate(async () => {
        document.querySelectorAll("img[loading='lazy']").forEach((image) => image.setAttribute("loading", "eager"));
        await Promise.all(Array.from(document.images, (image) => image.decode().catch(() => undefined)));
      });
      await page.screenshot({
        path: path.join(root, `${name}-${width}.png`),
        fullPage: true,
        animations: "disabled",
      });
      const metrics = await page.evaluate(() => ({
        h1: document.querySelector("h1")?.textContent?.trim() ?? null,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      results.push({ mode, width, route, status: response?.status(), ...metrics, pageErrors: [...pageErrors] });
      pageErrors.length = 0;
    }

    if (width === 390 || width >= 1440) {
      await page.goto(origin, { waitUntil: "domcontentloaded" });
      const header = page.locator(".site-header");
      if (width >= 1200) {
        await header.getByRole("button", { name: "Services" }).first().click();
      } else {
        await header.getByRole("button", { name: "Open menu" }).click();
      }
      await page.screenshot({
        path: path.join(root, `navigation-${width}.png`),
        fullPage: false,
        animations: "disabled",
      });
      await context.close();
    } else {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

await fs.writeFile(path.join(root, "metrics.json"), `${JSON.stringify(results, null, 2)}\n`);
console.log(JSON.stringify({
  mode,
  routes: routes.length,
  viewports: viewports.length,
  screenshots: (await fs.readdir(root)).filter((name) => name.endsWith(".png")).length,
  issues: results.filter((result) => result.status !== 200 || result.overflow || result.pageErrors.length),
  output: root,
}, null, 2));
