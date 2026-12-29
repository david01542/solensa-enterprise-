import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const baseURL = process.env.SOLENSA_BASE_URL ?? "http://localhost:3000";
const output = "qa/hero-sphere-review";
await mkdir(`${output}/screenshots`, { recursive: true });
await mkdir(`${output}/recordings`, { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--use-gl=angle", "--use-angle=swiftshader"] });
const errors = [];
const dismissCookie = () => {
  document.cookie = "solensa-cookie-preferences=%7B%22analytics%22%3Afalse%2C%22functional%22%3Atrue%2C%22marketing%22%3Afalse%7D; path=/; max-age=31536000";
};

// Check all requested breakpoints without rebuilding the animated WebGL scene.
const layoutContext = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const layoutPage = await layoutContext.newPage();
await layoutPage.addInitScript(dismissCookie);
await layoutPage.route("**/solensa-hero.js", (route) => route.fulfill({ contentType: "application/javascript", body: "window.SolensaHeroSphere={init:function(){return {live:false,destroy:function(){}}}}" }));
await layoutPage.goto(baseURL, { waitUntil: "domcontentloaded" });
const viewportChecks = [];
for (const width of [360, 375, 390, 768, 1024, 1280, 1440, 1920]) {
  await layoutPage.setViewportSize({ width, height: width < 700 ? 820 : 900 });
  viewportChecks.push(await layoutPage.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth, heading: !!document.querySelector("#home-heading") })));
}
await layoutContext.close();

const desktopContext = await browser.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: `${output}/recordings`, size: { width: 1280, height: 800 } } });
const page = await desktopContext.newPage();
page.setDefaultTimeout(30000);
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
page.on("requestfailed", (request) => errors.push(`${request.url()}: ${request.failure()?.errorText ?? "request failed"}`));
await page.addInitScript(dismissCookie);
await page.goto(baseURL, { waitUntil: "domcontentloaded" });
await page.waitForFunction(() => document.querySelector(".home-hero-sphere")?.dataset.firstFrame === "true", { timeout: 25000 });
const forming = await page.evaluate(() => ({
  live: document.querySelector(".home-hero-sphere")?.classList.contains("is-live"),
  firstFrame: document.querySelector(".home-hero-sphere")?.dataset.firstFrame,
  fallbackVisible: getComputedStyle(document.querySelector(".sv__fallback")).visibility !== "hidden",
  copyHidden: getComputedStyle(document.querySelector(".home-hero-eyebrow")).opacity === "0",
  stage: (() => { const r = document.querySelector(".home-hero-sphere .sv__stage").getBoundingClientRect(); return { width: Math.round(r.width), height: Math.round(r.height) }; })(),
}));
await page.screenshot({ path: `${output}/screenshots/hero-forming.png`, timeout: 60000 });
await page.waitForFunction(() => document.querySelector(".home-hero")?.dataset.sphereState === "settled", { timeout: 15000 });
await page.mouse.move(1120, 360);
await page.waitForTimeout(120);
const desktop = await page.evaluate(() => ({
  state: document.querySelector(".home-hero")?.dataset.sphereState,
  heading: document.querySelector("#home-heading")?.innerText,
  eyebrow: document.querySelector(".home-hero-eyebrow")?.innerText,
  supporting: document.querySelector(".home-hero-supporting")?.innerText,
  actions: [...document.querySelectorAll(".home-hero-actions a")].map((link) => ({ text: link.innerText.trim(), href: link.getAttribute("href") })),
  headingVisible: Number(getComputedStyle(document.querySelector("#home-heading")).opacity) > 0.9,
  sphereCenterX: Math.round(document.querySelector(".home-hero-sphere").__sv.cxf),
  sphereInteractive: !!document.querySelector(".home-hero-sphere").__sv.ptr.on,
}));
await page.screenshot({ path: `${output}/screenshots/hero-desktop.png`, timeout: 60000 });
await page.waitForTimeout(2500);
const desktopVideo = page.video();
await desktopContext.close();
const videoPath = await desktopVideo?.path();

const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mobilePage = await mobileContext.newPage();
mobilePage.on("pageerror", (error) => errors.push(error.message));
await mobilePage.addInitScript(dismissCookie);
await mobilePage.goto(baseURL, { waitUntil: "domcontentloaded" });
await mobilePage.waitForFunction(() => document.querySelector(".home-hero")?.dataset.sphereState === "settled", { timeout: 25000 });
const mobile = await mobilePage.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth, headingVisible: Number(getComputedStyle(document.querySelector("#home-heading")).opacity) > 0.9, canvas: !!document.querySelector(".home-hero-sphere canvas") }));
await mobilePage.screenshot({ path: `${output}/screenshots/hero-mobile.png`, timeout: 60000 });
await mobileContext.close();

const fallbackContext = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
const fallbackPage = await fallbackContext.newPage();
fallbackPage.on("pageerror", (error) => errors.push(error.message));
await fallbackPage.addInitScript(dismissCookie);
await fallbackPage.addInitScript(() => {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...args) { return type === "webgl" || type === "experimental-webgl" ? null : original.call(this, type, ...args); };
});
await fallbackPage.goto(baseURL, { waitUntil: "domcontentloaded" });
await fallbackPage.waitForFunction(() => document.querySelector(".home-hero")?.dataset.sphereState === "settled", { timeout: 10000 });
const fallback = await fallbackPage.evaluate(() => ({ state: document.querySelector(".home-hero")?.dataset.sphereState, copyVisible: Number(getComputedStyle(document.querySelector("#home-heading")).opacity) > 0.9, canvas: !!document.querySelector(".home-hero-sphere canvas"), fallbackVisible: getComputedStyle(document.querySelector(".sv__fallback")).visibility !== "hidden" }));
await fallbackContext.close();
await browser.close();

const result = { forming, desktop, mobile, fallback, viewportChecks, errors, videoPath };
console.log(JSON.stringify(result, null, 2));
if (!forming.live || forming.firstFrame !== "true" || !forming.fallbackVisible || !forming.copyHidden || desktop.state !== "settled" || !desktop.headingVisible || !desktop.sphereInteractive || mobile.documentWidth > mobile.width || !mobile.headingVisible || !fallback.copyVisible || fallback.canvas || !fallback.fallbackVisible || viewportChecks.some((item) => item.documentWidth > item.width) || errors.length) process.exitCode = 1;
