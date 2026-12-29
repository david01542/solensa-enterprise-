import { test, expect } from "@playwright/test";

const routes = [
  "/services/website-development/",
  "/services/website-development/corporate-website-development/",
  "/services/website-development/enterprise-website-development/",
  "/services/website-development/business-website-development/",
  "/services/website-development/e-commerce-website-development/",
  "/services/website-development/custom-website-development/",
  "/services/website-development/web-application-development/",
  "/services/website-development/progressive-web-application-development/",
  "/services/website-development/saas-website-development/",
  "/services/website-development/cms-development/",
  "/services/website-development/custom-cms-development/",
  "/services/website-development/website-redesign/",
  "/services/website-development/website-migration/",
  "/services/website-development/website-maintenance/",
  "/services/website-development/website-security-and-optimization/",
  "/services/website-development/website-performance-optimization/",
  "/services/website-development/responsive-website-development/",
  "/services/website-development/web-portal-development/",
  "/services/website-development/landing-page-development/",
  "/services/website-development/website-architecture-and-technical-implementation/",
];

test("Category 4 catalogue and all 19 exact detail routes render at desktop and mobile", async ({ page }) => {
  const browserErrors: string[] = [];
  const internalLinks = new Set<string>();
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") browserErrors.push(message.text()); });
  const widths = [1440, 390];
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 960 });
    for (const route of routes) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${route} at ${width}`).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const metadata = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content"),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        viewport: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(metadata.title.length, route).toBeGreaterThan(10);
      expect(metadata.description?.length, route).toBeGreaterThan(40);
      expect(metadata.canonical, route).toContain(route.replace(/\/$/, ""));
      expect(metadata.scrollWidth, `${route} horizontal overflow at ${width}`).toBeLessThanOrEqual(metadata.viewport + 1);
      if (width === 1440) {
        const links = await page.locator('a[href^="/"]').evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute("href") ?? ""));
        for (const href of links) if (href && !href.startsWith("//")) internalLinks.add(href.split("#")[0]);
      }
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [routes[0], routes[1], routes[7], routes[19], "/services/digital-transformation/", "/services/digital-transformation/digital-marketing/", "/services/management-systems/", "/services/management-systems/enterprise-resource-planning-erp-systems/", "/services/software-development/", "/services/software-development/custom-software-engineering/"]) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `reduced motion ${route}`).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  }
  const brokenLinks: string[] = [];
  for (const href of internalLinks) {
    const result = await page.request.get(href);
    if (result.status() >= 400) brokenLinks.push(`${result.status()} ${href}`);
  }
  expect(brokenLinks, `broken internal links: ${brokenLinks.join(", ")}`).toEqual([]);
  expect(browserErrors).toEqual([]);
});
