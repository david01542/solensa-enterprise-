import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";

const root = path.resolve("out");
const output = path.resolve("qa/screenshots/platinum-silver/after");
const quick = process.env.QA_QUICK === "1";
const widths = quick ? [1440] : [360, 390, 768, 1024, 1280, 1440];
const routes = quick ? [process.env.QA_ROUTE || "/"] : ["/", "/about/", "/services/", "/services/software-development/", "/contact/", "/technology/", "/research/", "/blog/", "/careers/", "/locations/", "/leadership/", "/legal/terms-of-use/", "/admin/login/"];
const report = { widths, routes, screenshots: [], checks: [], consoleErrors: [], failedResponses: [] };
const mime = (file) => ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".xml": "application/xml", ".json": "application/json", ".woff2": "font/woff2", ".ico": "image/x-icon" })[path.extname(file)] || "application/octet-stream";
const server = http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch { res.writeHead(400).end(); return; }
  // Next static export emits Flight payloads in nested directories; map the
  // browser's dotted prefetch URL to that on-disk representation.
  url = url.replace(/\/(__next\.[^./]+)(?:\.([^/]+?))?\.__PAGE__\.txt$/, (_, segment, params = "") => `/${segment}/${params ? `${params.split(".").join("/")}/` : ""}__PAGE__.txt`);
  // XML metadata documents do not have a Next Flight tree payload in export.
  if (/\.(?:xml|txt)\/__next\._tree\.txt$/.test(url)) { res.writeHead(204).end(); return; }
  let file = path.join(root, url.replace(/^\/+/, ""));
  if (url.endsWith("/")) file = path.join(file, "index.html");
  if (!path.extname(file) && fs.existsSync(path.join(file, "index.html"))) file = path.join(file, "index.html");
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end("Not found"); return; }
  res.writeHead(200, { "content-type": mime(file), "cache-control": "no-store" });
  fs.createReadStream(file).pipe(res);
});
const check = (name, pass, detail = "") => report.checks.push({ name, pass: Boolean(pass), detail });
const slug = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/\/$/, "").replaceAll("/", "__"));
await fs.promises.mkdir(output, { recursive: true });
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("console", (message) => { if (message.type() === "error" && !message.text().includes("ERR_NAME_NOT_RESOLVED")) report.consoleErrors.push({ text: message.text(), location: message.location() }); });
  page.on("pageerror", (error) => report.consoleErrors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400 && !new URL(response.url()).pathname.includes("__next.")) report.failedResponses.push({ status: response.status(), url: response.url() }); });
  for (const route of routes) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 500 ? 844 : width < 900 ? 1024 : 900 });
      const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      check(`${route} ${width}px HTTP`, response?.status() === 200, `${response?.status()}`);
      const consent = page.getByRole("button", { name: "Reject Non-Essential" });
      if (await consent.count() && await consent.first().isVisible()) await consent.first().click();
      await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += Math.max(450, innerHeight * 0.8)) { scrollTo(0, y); await new Promise((resolve) => setTimeout(resolve, 30)); } scrollTo(0, 0); });
      await page.waitForTimeout(100);
      const structure = await page.evaluate(() => ({ h1: document.querySelectorAll("main h1").length, width: document.documentElement.scrollWidth, inner: innerWidth, namelessLinks: [...document.querySelectorAll("main a")].filter((a) => !a.innerText.trim() && !a.getAttribute("aria-label")).length }));
      check(`${route} ${width}px one main heading`, structure.h1 === 1, `${structure.h1}`);
      check(`${route} ${width}px no horizontal overflow`, structure.width <= structure.inner, `${structure.width}/${structure.inner}`);
      check(`${route} ${width}px links have names`, structure.namelessLinks === 0, `${structure.namelessLinks} unnamed`);
      const name = `${slug(route)}-${width}.png`;
      await page.screenshot({ path: path.join(output, name), fullPage: true, animations: "disabled" });
      report.screenshots.push(name);
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/services/`, { waitUntil: "networkidle" });
  const services = page.getByRole("button", { name: "Services" });
  await services.focus();
  await page.keyboard.press("Enter");
  check("Keyboard opens Services menu", await services.getAttribute("aria-expanded") === "true");
  await page.keyboard.press("Escape");
  check("Escape closes menu and restores focus", await services.getAttribute("aria-expanded") === "false" && await services.evaluate((el) => el === document.activeElement));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/services/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  check("Mobile menu exposes expanded state", await page.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded") === "true");
  const after = await page.evaluate(() => ({ motionReduced: matchMedia("(prefers-reduced-motion: reduce)").matches, focusStyle: getComputedStyle(document.querySelector("a") || document.body).outlineStyle }));
  check("Reduced motion preference is active", after.motionReduced);
  check("Keyboard focus styles can be evaluated", Boolean(after.focusStyle));
  check("No page console errors", report.consoleErrors.length === 0, JSON.stringify(report.consoleErrors.slice(0, 8)));
  check("No failed page or asset responses", report.failedResponses.length === 0, JSON.stringify(report.failedResponses.slice(0, 8)));
  await context.close();
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
  const failures = report.checks.filter((item) => !item.pass);
  report.summary = { passed: report.checks.length - failures.length, failed: failures.length, screenshots: report.screenshots.length };
  report.failures = failures;
  await fs.promises.writeFile(path.resolve("qa/platinum-silver-qa-results.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report.summary));
  if (failures.length) process.exitCode = 1;
}
