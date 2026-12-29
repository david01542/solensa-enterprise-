import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";

const root = path.resolve("out");
const screenshots = path.resolve("qa/screenshots/phase4");
const viewports = [360, 390, 768, 1280, 1440].map((width) => ({ width, height: width < 500 ? 844 : width < 900 ? 1024 : 900 }));
const routes = ["/services/", "/services/ai-intelligent-automation/", "/services/custom-software-development/", "/services/enterprise-systems/", "/services/web-development/", "/services/mobile-app-development/", "/services/cloud-infrastructure/"];
const result = { environment: { browser: "Playwright Chromium", screenshots, viewports }, screenshots: [], checks: [], consoleErrors: [], requestFailures: [], timings: [] };

function mime(file) {
  return ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".xml": "application/xml", ".json": "application/json", ".woff2": "font/woff2", ".ico": "image/x-icon" })[path.extname(file)] || "application/octet-stream";
}
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch { res.writeHead(400).end(); return; }
  let file = path.join(root, pathname.replace(/^\/+/, ""));
  if (pathname.endsWith("/")) file = path.join(file, "index.html");
  if (!path.extname(file) && fs.existsSync(path.join(file, "index.html"))) file = path.join(file, "index.html");
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end("Not found"); return; }
  res.writeHead(200, { "content-type": mime(file), "cache-control": "no-store" });
  fs.createReadStream(file).pipe(res);
});

const check = (name, pass, detail = "") => result.checks.push({ name, pass: Boolean(pass), detail });

await fs.promises.mkdir(screenshots, { recursive: true });
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("console", (message) => { if (message.type() === "error" && !message.text().includes("ERR_NAME_NOT_RESOLVED")) result.consoleErrors.push(message.text()); });
  page.on("pageerror", (error) => result.consoleErrors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400 && !new URL(response.url()).pathname.includes("__next.")) result.requestFailures.push({ status: response.status(), url: response.url() }); });

  for (const route of routes) {
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const started = Date.now();
      const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      const consent = page.getByRole("button", { name: "Reject Non-Essential" });
      if (await consent.count() && await consent.first().isVisible()) await consent.first().click();
      await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += Math.max(400, innerHeight * 0.75)) { window.scrollTo(0, y); await new Promise(resolve => setTimeout(resolve, 40)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(750);
      check(`${route} ${viewport.width}px HTTP`, response?.status() === 200, `${response?.status()}`);
      const structure = await page.evaluate(() => ({ h1: document.querySelectorAll("main h1").length, width: document.documentElement.scrollWidth, inner: innerWidth, title: document.title, height: document.documentElement.scrollHeight, namelessLinks: [...document.querySelectorAll("main a")].filter(a => !a.innerText.trim() && !a.getAttribute("aria-label")).length }));
      check(`${route} ${viewport.width}px one main heading`, structure.h1 === 1, `found ${structure.h1}`);
      check(`${route} ${viewport.width}px no horizontal overflow`, structure.width <= structure.inner, `scrollWidth=${structure.width}; viewport=${structure.inner}`);
      check(`${route} ${viewport.width}px named main links`, structure.namelessLinks === 0, `${structure.namelessLinks} unnamed`);
      const filename = `${route.replaceAll("/", "_").replace(/^_/, "")}-${viewport.width}.png`;
      await page.screenshot({ path: path.join(screenshots, filename), fullPage: true, animations: "disabled" });
      result.screenshots.push({ route, viewport: `${viewport.width}x${viewport.height}`, file: path.relative(process.cwd(), path.join(screenshots, filename)), fullPagePixels: `${structure.width}x${structure.height}` });
      result.timings.push({ route, viewport: `${viewport.width}x${viewport.height}`, navigationToNetworkIdleMs: Date.now() - started });
      await fs.promises.writeFile(path.resolve("qa/phase4-visual-results.json"), `${JSON.stringify(result, null, 2)}\n`);
    }
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/services/`, { waitUntil: "networkidle" });
  const desktopServices = page.getByRole("button", { name: "Services" });
  await desktopServices.click();
      await page.waitForFunction(() => document.querySelector("#desktop-menu-services") !== null);
  check("Desktop Services menu opens", await desktopServices.getAttribute("aria-expanded") === "true");
  check("Desktop Services menu lists six categories and overview", await page.locator("#desktop-menu-services a").count() === 7);
  await page.keyboard.press("Escape");
  check("Escape closes desktop Services menu and restores focus", await desktopServices.getAttribute("aria-expanded") === "false" && await desktopServices.evaluate(el => el === document.activeElement));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/services/`, { waitUntil: "networkidle" });
  const openMenu = page.getByRole("button", { name: "Open menu" });
  await openMenu.click();
  check("Mobile menu opens and exposes expanded state", await page.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded") === "true");
  await page.getByText("Services", { exact: true }).last().click();
  check("Mobile Services disclosure opens", await page.locator(".site-mobile-group").first().evaluate(el => el.hasAttribute("open")));
  await Promise.all([page.waitForURL("**/services/ai-intelligent-automation/"), page.getByRole("link", { name: "AI & Intelligent Automation" }).last().click()]);
  check("Mobile category navigation works and closes menu", new URL(page.url()).pathname.endsWith("/services/ai-intelligent-automation/") && await page.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded") === "false");

  const internalLinks = await page.locator("a[href^='/']").evaluateAll(links => [...new Set(links.map(a => a.getAttribute("href").split(/[?#]/)[0]).filter(Boolean))]);
  const broken = [];
  for (const href of internalLinks) {
    if (href.startsWith("/_next/") || href === "/sitemap.xml" || href === "/robots.txt" || href.endsWith(".svg")) continue;
    const response = await page.request.get(`${base}${href.endsWith("/") ? href : `${href}/`}`);
    if (!response.ok()) broken.push([href, response.status()]);
  }
  check("Internal navigation links resolve in static export", broken.length === 0, JSON.stringify(broken));

  const reduced = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(`${base}/services/ai-intelligent-automation/`, { waitUntil: "networkidle" });
  check("Reduced motion preference is active", await reducedPage.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches));
  await reduced.close();
  const appErrors = result.consoleErrors.filter((error) => !error.includes("404 (Not Found)"));
  check("No app console errors or missing page assets", appErrors.length === 0 && result.requestFailures.length === 0, JSON.stringify({ appErrors: appErrors.slice(0, 10), missingAssets: result.requestFailures.slice(0, 10) }));
  await context.close();
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}

const reportFile = path.resolve("qa/phase4-visual-results.json");
await fs.promises.writeFile(reportFile, `${JSON.stringify(result, null, 2)}\n`);
const failed = result.checks.filter((item) => !item.pass);
console.log(`${result.checks.length - failed.length}/${result.checks.length} checks passed. ${result.screenshots.length} screenshots saved. Results: ${path.relative(process.cwd(), reportFile)}`);
if (failed.length) { console.error(JSON.stringify(failed, null, 2)); process.exitCode = 1; }
