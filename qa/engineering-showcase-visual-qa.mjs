import { chromium } from "playwright";
import fs from "node:fs/promises";

const origin = process.env.SOLENSA_QA_ORIGIN ?? "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => { if (message.type() === "error" && !message.text().includes("/_next/hmr")) errors.push(message.text()); });

await page.goto(`${origin}/`, { waitUntil: "networkidle" });
const rejectCookies = page.getByRole("button", { name: "Reject Non-Essential" });
if (await rejectCookies.isVisible().catch(() => false)) await rejectCookies.click();
await page.waitForTimeout(1800);
const dismissNewsletter = page.getByRole("button", { name: "Not now" });
if (await dismissNewsletter.isVisible().catch(() => false)) await dismissNewsletter.click();
await page.locator("#engineering-showcase-title").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await fs.mkdir("qa/screenshots", { recursive: true });
await page.locator("#engineering-showcase").screenshot({ path: "qa/screenshots/engineering-showcase-desktop.png", animations: "disabled" });

const section = page.locator("#engineering-showcase");
const links = await section.locator("a").evaluateAll((anchors) => anchors.map((anchor) => ({
  text: anchor.innerText.trim(),
  href: anchor.getAttribute("href"),
})));
const brokenLinks = [];
for (const link of links) {
  const path = link.href.endsWith("/") ? link.href : `${link.href}/`;
  const response = await page.request.get(`${origin}${path}`);
  if (!response.ok()) brokenLinks.push({ href: link.href, status: response.status() });
}

await page.setViewportSize({ width: 390, height: 844 });
await page.locator("#engineering-showcase-title").scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
const mobileOverflow = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: innerWidth }));
await page.locator("#engineering-showcase").screenshot({ path: "qa/screenshots/engineering-showcase-mobile.png", animations: "disabled" });
await page.emulateMedia({ reducedMotion: "reduce" });
const reducedMotion = await page.evaluate(() => ({ requested: matchMedia("(prefers-reduced-motion: reduce)").matches, introOpacity: getComputedStyle(document.querySelector(".engineering-showcase-intro-copy h2")).opacity }));
let referenceVideo = { readable: false };
try {
  const referencePage = await browser.newPage();
  await referencePage.goto("file:///C:/Users/Meta/Videos/Captures/XQL%20Group%20%E2%80%94%20B2B%20Marketing%20Agency%20for%20Software%20%26%20Tech%20Companies%20-%20Google%20Chrome%202026-12-16%2016-01-33.mp4");
  const video = referencePage.locator("video");
  if (await video.count()) {
    const duration = await video.evaluate((element) => element.duration);
    const time = Math.min(12, Math.max(0, duration - 1));
    await video.evaluate((element, seekTo) => { element.currentTime = seekTo; }, time);
    await referencePage.waitForTimeout(800);
    await referencePage.screenshot({ path: "qa/screenshots/xql-recording-reference.png" });
    referenceVideo = { readable: Number.isFinite(duration), duration: Number.isFinite(duration) ? Math.round(duration) : null, frameSeconds: time };
  }
  await referencePage.close();
} catch (error) {
  referenceVideo = { readable: false, issue: error instanceof Error ? error.message : String(error) };
}
console.log(JSON.stringify({
  heading: await page.locator("#engineering-showcase-title").innerText(),
  capabilityCards: await section.locator("article").count(),
  links,
  brokenLinks,
  mobileOverflow,
  viewportWidths: await (async () => {
    const widths = [];
    for (const width of [1920, 1440, 1280, 1024, 768, 390, 375, 360]) {
      await page.setViewportSize({ width, height: 900 });
      widths.push(await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth })));
    }
    return widths;
  })(),
  reducedMotion,
  referenceVideo,
  errors,
}, null, 2));
await browser.close();
