import { test, expect } from "@playwright/test";

const routes = [
  "/services/mobile-application-development/",
  "/services/mobile-application-development/android-application-development/",
  "/services/mobile-application-development/ios-application-development/",
  "/services/mobile-application-development/cross-platform-application-development/",
  "/services/mobile-application-development/native-mobile-application-development/",
  "/services/mobile-application-development/flutter-application-development/",
  "/services/mobile-application-development/react-native-application-development/",
  "/services/mobile-application-development/enterprise-mobile-applications/",
  "/services/mobile-application-development/business-mobile-applications/",
  "/services/mobile-application-development/e-commerce-mobile-applications/",
  "/services/mobile-application-development/custom-mobile-application-development/",
  "/services/mobile-application-development/mobile-api-integration/",
  "/services/mobile-application-development/mobile-application-ui-ux-development/",
  "/services/mobile-application-development/mobile-application-testing/",
  "/services/mobile-application-development/mobile-application-maintenance/",
  "/services/mobile-application-development/mobile-application-modernization/",
];

test("Category 5 category and 15 service routes pass desktop, mobile and reduced-motion checks", async ({ page }) => {
  const browserErrors: string[] = [];
  const internalLinks = new Set<string>();
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const failedResources: string[] = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") browserErrors.push(message.text()); });
  page.on("response", (response) => { if (response.status() >= 400) failedResources.push(`${response.status()} ${response.url()}`); });
  page.on("requestfailed", (request) => {
    const error = request.failure()?.errorText ?? "request failed";
    if (error !== "net::ERR_ABORTED") failedResources.push(`${error} ${request.url()}`);
  });

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 960 });
    for (const route of routes) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${route} at ${width}`).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const result = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        viewport: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        jsonLd: Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((script) => JSON.parse(script.textContent ?? "null")),
        missingImageAlt: Array.from(document.images).filter((image) => !image.hasAttribute("alt")).length,
        h2s: Array.from(document.querySelectorAll("main h2")).map((heading) => heading.textContent?.trim() ?? ""),
        visibleFaqCount: document.querySelectorAll("main details").length,
        unnamedControls: Array.from(document.querySelectorAll("main a, main button")).filter((element) => !(element.textContent?.trim() || element.getAttribute("aria-label") || element.getAttribute("aria-labelledby") || element.getAttribute("title"))).length,
        duplicateIds: Array.from(document.querySelectorAll("[id]")).map((element) => element.id).filter((id, index, all) => all.indexOf(id) !== index).length,
      }));
      expect(result.title.length, route).toBeGreaterThan(12);
      expect(result.description.length, route).toBeGreaterThan(55);
      expect(result.canonical, route).toContain(route.replace(/\/$/, ""));
      expect(result.documentWidth, `${route} horizontal overflow at ${width}`).toBeLessThanOrEqual(result.viewport + 1);
      expect(result.jsonLd.length, `${route} JSON-LD`).toBeGreaterThan(0);
      expect(result.jsonLd.some((schema) => schema?.["@type"] === "FAQPage"), `${route} FAQPage schema`).toBe(false);
      expect(result.missingImageAlt, `${route} images without alt`).toBe(0);
      expect(result.unnamedControls, `${route} unnamed controls`).toBe(0);
      expect(result.duplicateIds, `${route} duplicate ids`).toBe(0);
      expect(new Set(result.h2s).size, `${route} duplicate main H2 text`).toBe(result.h2s.length);
      if (route !== routes[0]) expect(result.visibleFaqCount, `${route} visible FAQ disclosures`).toBeGreaterThan(0);
      if (route !== routes[0]) expect(result.jsonLd.some((schema) => schema?.["@type"] === "Service" && schema.description === result.description), `${route} Service JSON-LD`).toBe(true);
      if (route === routes[0]) expect(result.jsonLd.some((schema) => schema?.["@type"] === "CollectionPage"), "category CollectionPage JSON-LD").toBe(true);
      if (width === 1440) {
        titles.add(result.title);
        descriptions.add(result.description);
        const links = await page.locator('a[href^="/"]').evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute("href") ?? ""));
        for (const href of links) if (href && !href.startsWith("//")) internalLinks.add(href.split("#")[0]);
      }
    }
  }

  expect(titles.size, "unique titles including category landing").toBe(routes.length);
  expect(descriptions.size, "unique descriptions including category landing").toBe(routes.length);

  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [routes[0], routes[1], routes[5], routes[11], routes[15], "/services/digital-transformation/", "/services/management-systems/", "/services/software-development/", "/services/website-development/"]) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `reduced motion ${route}`).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  }

  await page.goto(routes[0], { waitUntil: "domcontentloaded" });
  await page.evaluate(() => {
    window.localStorage.setItem("solensa-selected-market", "ukraine");
    window.dispatchEvent(new Event("solensa-market-change"));
  });
  await expect(page.getByRole("status")).toContainText("listed for Ukraine");
  await expect(page.locator('a[href^="/services/mobile-application-development/"]')).toHaveCount(15);

  const brokenLinks: string[] = [];
  for (const href of internalLinks) {
    const response = await page.request.get(href);
    if (response.status() >= 400) brokenLinks.push(`${response.status()} ${href}`);
  }
  expect(brokenLinks, `broken internal links: ${brokenLinks.join(", ")}`).toEqual([]);
  expect(failedResources, `failed browser resources: ${failedResources.join(", ")}`).toEqual([]);
  expect(browserErrors).toEqual([]);
});
