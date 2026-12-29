import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));

try {
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  const capability = page.getByRole("button", { name: /Software Development/ }).first();
  await capability.click();
  assert.equal(await capability.getAttribute("aria-pressed"), "true");
  assert.match(await page.locator("#home-capability-detail h3").innerText(), /Software Development/);

  await page.goto("http://localhost:3000/businesses/", { waitUntil: "domcontentloaded" });
  await page.getByPlaceholder("Search capabilities").fill("Software Development");
  assert.equal(await page.getByRole("heading", { name: "Software Development", exact: true }).count(), 1);
  assert.equal(await page.getByRole("heading", { name: "Digital Transformation & Marketing", exact: true }).count(), 0);

  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Services" }).first().click();
  const serviceMenuButton = page.getByRole("button", { name: "Services" }).first();
  assert.equal(await serviceMenuButton.getAttribute("aria-expanded"), "true");
  assert.equal(await page.locator("#desktop-menu-services").isVisible(), true);
  assert.deepEqual(pageErrors, []);
  console.log(JSON.stringify({ capabilitySelection: "passed", directorySearch: "passed", desktopNavigation: "passed", pageErrors }, null, 2));
} finally {
  await browser.close();
}
