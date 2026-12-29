import fs from "node:fs/promises";
import { chromium } from "playwright";

const browser = await chromium.launch();
try {
  const results = [];
  await fs.mkdir("qa/screenshots/solensa-redesign-2026-12-14/after", { recursive: true });
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    await page.context().addCookies([{ name: "solensa-newsletter-dismissed", value: "1", domain: "localhost", path: "/", expires: Math.floor(Date.now() / 1000) + 3600, httpOnly: false, secure: false, sameSite: "Lax" }]);
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    const rejectCookies = page.getByRole("button", { name: /reject non-essential/i });
    if (await rejectCookies.isVisible().catch(() => false)) await rejectCookies.click();
    const capabilityHeading = page.locator(".home-capability-heading").locator("xpath=..");
    const initialRevealOpacity = Number.parseFloat(await capabilityHeading.evaluate((element) => getComputedStyle(element).opacity));
    const headingTop = await capabilityHeading.evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((top) => window.scrollTo(0, top - window.innerHeight * 0.8), headingTop);
    await page.waitForTimeout(500);
    const partialRevealOpacity = Number.parseFloat(await capabilityHeading.evaluate((element) => getComputedStyle(element).opacity));
    await page.evaluate((top) => window.scrollTo(0, top - window.innerHeight * 0.5), headingTop);
    await page.waitForTimeout(500);
    const completedRevealOpacity = Number.parseFloat(await capabilityHeading.evaluate((element) => getComputedStyle(element).opacity));
    const diagram = page.locator(".workflow-orbit");
    await diagram.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const metrics = await diagram.evaluate((element) => ({
      panel: { width: element.clientWidth, height: element.clientHeight },
      diagram: {
        width: element.querySelector(".workflow-orbit-svg")?.clientWidth,
        height: element.querySelector(".workflow-orbit-svg")?.clientHeight,
      },
      divisionNodes: element.querySelectorAll(".workflow-division").length,
      processNodes: element.querySelectorAll(".workflow-stage-node").length,
      status: element.querySelector(".workflow-orbit-status")?.innerText,
    }));
    await page.screenshot({ path: `qa/screenshots/solensa-redesign-2026-12-14/after/workflow-square-${width}.png`, fullPage: true });
    await diagram.locator(".workflow-division").nth(2).locator(".workflow-label-hit").click();
    metrics.selectedDivision = await diagram.locator(".workflow-orbit-status").innerText();
    const processNode = diagram.locator(".workflow-stage-node").nth(0);
    await processNode.focus();
    await processNode.press("Enter");
    metrics.selectedProcess = await diagram.locator(".workflow-orbit-status").innerText();
    results.push({ width, scrollReveal: { initial: initialRevealOpacity, partial: partialRevealOpacity, complete: completedRevealOpacity }, ...metrics });
    await page.close();
  }
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
