import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import axeCore from "axe-core";

const outRoot = path.resolve("out");
const screenshotRoot = path.resolve("qa/screenshots/solensa-completion");

async function htmlRoutes(directory = outRoot, prefix = ""): Promise<string[]> {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const routes: string[] = [];
  for (const entry of entries) {
    const relative = path.posix.join(prefix, entry.name);
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "solensa-workflow" || entry.name === "solensa-workflow-zip") continue;
      routes.push(...await htmlRoutes(absolute, relative));
    }
    // Next static pages are emitted as index.html files. Standalone public HTML
    // widgets (for example the animated Solensa name iframe) are assets, not routes.
    else if (entry.isFile() && entry.name === "index.html") {
      const normalized = relative.split(path.sep).join("/");
      if (normalized === "404/index.html" || normalized === "_not-found/index.html") continue;
      const route = relative === "index.html" ? "/" : `/${relative.replace(/\/index\.html$/, "/")}`;
      routes.push(route.replace(/\/+/g, "/"));
    }
  }
  return [...new Set(routes)].sort();
}

test("all exported pages return successfully and contain a server-rendered heading", async () => {
  const routes = await htmlRoutes();
  expect(routes.length).toBeGreaterThan(200);
  console.log(`Public route census: ${routes.length} HTML routes.`);
  const routeSet = new Set(routes);
  const failures: string[] = [];
  for (let offset = 0; offset < routes.length; offset += 20) {
    await Promise.all(routes.slice(offset, offset + 20).map(async (route) => {
      try {
        const response = await fetch(`http://127.0.0.1:4178${route}`);
        const html = await response.text();
        if (response.status !== 200) failures.push(`${route}: ${response.status}`);
        if (!/<h1\b/i.test(html)) failures.push(`${route}: missing server-rendered h1`);
        const needsMarketRouteCheck = /^\/(businesses\/(artificial-intelligence|cloud-infrastructure|research-development)|services\/(artificial-intelligence|cloud-infrastructure|research-development)\/[^/]+\/)/.test(route);
        if (needsMarketRouteCheck) {
          const canonicalTag = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0];
          const canonicalHref = canonicalTag?.match(/href=["']([^"']+)["']/i)?.[1];
          if (!canonicalHref) failures.push(`${route}: missing canonical URL`);
          else {
            const canonicalPath = new URL(canonicalHref).pathname;
            if (!routeSet.has(canonicalPath)) failures.push(`${route}: canonical target is not a generated public route (${canonicalPath})`);
          }
        }
      } catch (error) {
        failures.push(`${route}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }));
  }
  expect(failures, failures.join("\n")).toEqual([]);
});

test("valid restricted services remain readable and report market availability", async ({ page }) => {
  await page.goto("/businesses/artificial-intelligence/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => {
    window.localStorage.setItem("solensa-selected-market", "ukraine");
    window.dispatchEvent(new Event("solensa-market-change"));
  });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Artificial Intelligence");
  await expect(page.getByRole("status")).toContainText("not in the current service listing for Ukraine");

  await page.goto("/services/artificial-intelligence/ai-application-development/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI Application Development");
  await expect(page.getByRole("status")).toContainText("not in the current service listing for Ukraine");

  await page.goto("/services/cloud-infrastructure/cloud-application-development/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("status")).toContainText("not in the current service listing for Ukraine");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /software-development\/cloud-application-development/);

  const invalid = await page.request.get("/services/not-a-real-category/not-a-real-service/");
  expect(invalid.status()).toBe(404);

  await page.evaluate(() => {
    window.localStorage.setItem("solensa-selected-market", "united-states");
    window.dispatchEvent(new Event("solensa-market-change"));
  });
  await page.goto("/services/artificial-intelligence/ai-application-development/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("status")).toContainText("listed for United States");
});

test("project scenario filters and reduced-motion presentation are usable", async ({ page }) => {
  await page.goto("/projects/", { waitUntil: "domcontentloaded" });
  const aiFilter = page.getByRole("button", { name: "Applied AI" });
  await aiFilter.scrollIntoViewIfNeeded();
  await aiFilter.click();
  const aiScenario = page.locator('a[href="/projects/reviewable-ai-knowledge-workflow/"]');
  await aiScenario.scrollIntoViewIfNeeded();
  await expect(aiScenario).toBeVisible();
  await expect(page.locator('a[href="/projects/connected-enterprise-workflows/"]')).toHaveCount(0);
  expect((await page.request.get("/projects/connected-enterprise-workflows/")).status()).toBe(404);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/industries/healthcare/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: "Healthcare" })).toBeVisible();
});

test("required viewports render key pages without horizontal overflow", async ({ page }) => {
  await fs.mkdir(screenshotRoot, { recursive: true });
  const viewports = [360, 375, 390, 768, 1024, 1280, 1440, 1920];
  const routes = ["/", "/about/", "/services/", "/businesses/", "/technology/", "/insights/", "/contact/", "/locations/", "/industries/", "/industries/healthcare/", "/industries/retail-digital-commerce/", "/projects/", "/case-studies/", "/case-studies/template/"];
  for (const width of viewports) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 960 });
    for (const route of routes) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${route} at ${width}px`).toBe(200);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      if (dimensions.content > dimensions.viewport + 1) {
        const overflowElements = await page.locator("body *").evaluateAll((elements) => elements
          .map((element) => ({ element, rect: element.getBoundingClientRect() }))
          .filter(({ rect }) => rect.right > document.documentElement.clientWidth + 2 || rect.left < -2)
          .slice(0, 8)
          .map(({ element, rect }) => ({
            tag: element.tagName,
            className: typeof element.className === "string" ? element.className : "",
            text: element.textContent?.trim().slice(0, 60),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          })));
        expect(dimensions.content, `${route} overflows at ${width}px: ${JSON.stringify({ ...dimensions, overflowElements })}`).toBeLessThanOrEqual(dimensions.viewport + 1);
      }
      if (["/", "/services/", "/contact/", "/industries/", "/industries/healthcare/", "/projects/", "/case-studies/", "/case-studies/template/"].includes(route)) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(850);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(screenshotRoot, `${width}-${route === "/" ? "home" : route.replaceAll("/", "-") || "root"}.png`), animations: "disabled" });
      }
    }
  }
});

test("desktop and mobile navigation support pointer and keyboard operation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const services = page.getByRole("button", { name: "Services" }).first();
  await services.click();
  await expect(services).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(services).toHaveAttribute("aria-expanded", "false");

  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("inquiry form native required-field validation blocks an empty submission", async ({ page }) => {
  await page.goto("/contact/", { waitUntil: "domcontentloaded" });
  const form = page.locator("form").first();
  await expect(form).toBeVisible();
  const validity = await form.evaluate((element) => (element as HTMLFormElement).checkValidity());
  expect(validity).toBe(false);
  expect(await page.locator('input[name="name"]').count()).toBeGreaterThan(0);
  expect(await page.locator('input[type="email"]').count()).toBeGreaterThan(0);
});

test("representative route runtime, image and network diagnostics are recorded", async ({ page }) => {
  const routes = ["/", "/about/", "/businesses/artificial-intelligence/", "/services/artificial-intelligence/ai-application-development/", "/technology/", "/research/", "/insights/", "/careers/", "/contact/", "/locations/", "/industries/", "/industries/healthcare/", "/projects/", "/case-studies/", "/case-studies/template/", "/legal/terms-of-use/"];
  const consoleErrors: Array<{ route: string; message: string }> = [];
  const pageErrors: Array<{ route: string; message: string }> = [];
  const failedRequests: Array<{ route: string; url: string; error: string | null }> = [];
  const badResponses: Array<{ route: string; url: string; status: number }> = [];
  const brokenImages: Array<{ route: string; src: string }> = [];
  let currentRoute = "";

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push({ route: currentRoute, message: message.text() });
  });
  page.on("pageerror", (error) => pageErrors.push({ route: currentRoute, message: error.message }));
  page.on("requestfailed", (request) => {
    const error = request.failure()?.errorText ?? null;
    if (error !== "net::ERR_ABORTED") failedRequests.push({ route: currentRoute, url: request.url(), error });
  });
  page.on("response", (response) => {
    if (response.status() >= 400) badResponses.push({ route: currentRoute, url: response.url(), status: response.status() });
  });

  for (const route of routes) {
    currentRoute = route;
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => Array.from(document.images).filter((image) => {
      const rect = image.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    }).every((image) => image.complete));
    const images = await page.locator("img").evaluateAll((elements) => elements.map((element) => ({
      src: (element as HTMLImageElement).currentSrc || (element as HTMLImageElement).src,
      broken: (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth === 0,
    })));
    for (const image of images.filter((item) => item.broken)) brokenImages.push({ route, src: image.src });
  }

  const report = { routes, consoleErrors, pageErrors, failedRequests, badResponses, brokenImages };
  await fs.writeFile("qa/solensa-frontend-runtime.json", `${JSON.stringify(report, null, 2)}\n`);
  console.log(`Runtime diagnostics: ${pageErrors.length} page errors, ${consoleErrors.length} console errors, ${failedRequests.length} failed requests, ${badResponses.length} error responses and ${brokenImages.length} broken image elements; see qa/solensa-frontend-runtime.json`);
});

test("axe accessibility results recorded for core public pages", async ({ page }) => {
  const reports: Array<{ route: string; violations: Array<{ id: string; impact: string | null | undefined; help: string; targets: unknown[] }> }> = [];
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/about/", "/services/", "/contact/", "/locations/", "/industries/", "/industries/healthcare/", "/projects/", "/case-studies/", "/case-studies/template/"]) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    if (route === "/") {
      await expect(page.locator("h1").first()).toBeVisible();
      await page.waitForFunction(() => {
        const heading = document.querySelector("h1");
        return Boolean(heading && Number.parseFloat(getComputedStyle(heading).opacity) > 0.98);
      });
    }
    await page.waitForTimeout(900);
    const result = await page.evaluate(async (source) => {
      (0, eval)(source);
      const globalWindow = window as unknown as { axe?: typeof axeCore };
      if (!globalWindow.axe) throw new Error("axe-core failed to attach to the page");
      return await globalWindow.axe.run(document);
    }, axeCore.source);
    reports.push({ route, violations: result.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      targets: violation.nodes.map((node) => node.target),
    })) });
  }
  await fs.mkdir(path.dirname(path.resolve("qa/solensa-frontend-axe.json")), { recursive: true });
  await fs.writeFile("qa/solensa-frontend-axe.json", `${JSON.stringify(reports, null, 2)}\n`);
  const total = reports.reduce((sum, report) => sum + report.violations.length, 0);
  console.log(`axe: ${total} violations across ${reports.length} core routes; see qa/solensa-frontend-axe.json`);
});
