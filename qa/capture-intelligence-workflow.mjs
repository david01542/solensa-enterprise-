import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const output = path.resolve("qa/screenshots/solensa-redesign-2026-12-14/after");
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const metrics = [];
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: width < 800 ? 844 : 1000 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".intelligence-workflow .intelligence-node");
    const rejectCookies = page.getByRole("button", { name: /reject non-essential/i });
    if (await rejectCookies.isVisible().catch(() => false)) await rejectCookies.click();
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(response?.status(), 200);
    assert.equal(await page.locator(".intelligence-workflow .intelligence-node").count(), 8);
    assert.equal(overflow, false);

    const softwareNode = page.locator('.intelligence-node[aria-label^="Software Development"]');
    await softwareNode.click();
    assert.equal(await softwareNode.getAttribute("aria-pressed"), "true");
    const selectedTitle = await page.locator(".intelligence-inspector-copy strong").innerText();
    assert.match(selectedTitle, /Software Development/i);
    await page.getByRole("button", { name: "Pause orbital motion" }).click();
    await page.getByRole("button", { name: "Reset workflow focus" }).click();
    assert.match(await page.locator(".intelligence-inspector-copy strong").innerText(), /Solensa Core/i);
    await page.locator(".intelligence-workflow").scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(output, `intelligence-workflow-${width}.png`), fullPage: false, animations: "disabled" });
    metrics.push({ width, status: response.status(), nodes: 8, overflow, errors });
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
await fs.writeFile(path.join(output, "intelligence-workflow-metrics.json"), `${JSON.stringify(metrics, null, 2)}\n`);
console.log(JSON.stringify(metrics, null, 2));
