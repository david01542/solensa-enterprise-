import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve("qa/screenshots/solensa-xql-visual-transformation");
const widths = [390, 768, 1440, 1920];
const pairs = [
  ["homepage-full", (width) => `home-${width}.png`],
  ["navigation", (width) => `navigation-${width}.png`],
  ["business-capabilities", (width) => `home-section-02-${width}.png`],
  ["technology-diagram", (width) => `home-section-03-${width}.png`],
  ["engineering-proof", (width) => `home-section-04-${width}.png`],
  ["operating-approach", (width) => `home-section-05-${width}.png`],
  ["markets", (width) => `home-section-06-${width}.png`],
  ["leadership", (width) => `home-section-07-${width}.png`],
  ["insights", (width) => `home-section-08-${width}.png`],
  ["about", (width) => `about-${width}.png`],
  ["services", (width) => `services-${width}.png`],
  ["service-detail", (width) => `service-detail-${width}.png`],
  ["industry", (width) => `industry-${width}.png`],
  ["business-division", (width) => `business-division-${width}.png`],
  ["projects", (width) => `projects-${width}.png`],
  ["project-scenario", (width) => `project-scenario-${width}.png`],
  ["technology", (width) => `technology-${width}.png`],
  ["research", (width) => `research-${width}.png`],
  ["leadership-page", (width) => `leadership-${width}.png`],
  ["insights-page", (width) => `insights-${width}.png`],
  ["careers", (width) => `careers-${width}.png`],
  ["contact", (width) => `contact-${width}.png`],
];

const output = path.join(root, "comparison");
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();

try {
  const page = await browser.newPage({ viewport: { width: 1800, height: 1040 }, deviceScaleFactor: 1 });
  for (const width of widths) {
    for (const [name, fileName] of pairs) {
      const beforePath = path.join(root, "before", fileName(width));
      const afterPath = path.join(root, "after", fileName(width));
      const [beforeBytes, afterBytes] = await Promise.all([fs.readFile(beforePath), fs.readFile(afterPath)]);
      const srcBefore = `data:image/png;base64,${beforeBytes.toString("base64")}`;
      const srcAfter = `data:image/png;base64,${afterBytes.toString("base64")}`;
      await page.setContent(`<!doctype html><html><head><style>
        *{box-sizing:border-box}body{margin:0;padding:24px;background:#e5e9ec;color:#090b0d;font:500 14px/1.4 system-ui,sans-serif}
        header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px}h1{margin:0;font-size:22px;letter-spacing:-.04em}.width{color:#5d6870;font-size:12px;letter-spacing:.12em;text-transform:uppercase}
        main{display:grid;grid-template-columns:1fr 1fr;gap:12px}.panel{min-width:0;overflow:hidden;border:1px solid #bec5ca;background:#f5f6f7}.label{height:32px;padding:8px 12px;background:#171b1f;color:#f5f6f7;font-size:11px;letter-spacing:.12em;text-transform:uppercase}
        .view{height:900px;display:grid;place-items:center;padding:10px;background:#bec5ca}.view img{display:block;max-width:100%;max-height:880px;object-fit:contain;object-position:top center}
      </style></head><body><header><h1>${name.replaceAll("-", " ")}</h1><span class="width">${width}px / Before and after</span></header><main><section class="panel"><div class="label">Before</div><div class="view"><img src="${srcBefore}"/></div></section><section class="panel"><div class="label">After</div><div class="view"><img src="${srcAfter}"/></div></section></main></body></html>`);
      await page.locator("img").first().waitFor({ state: "visible" });
      await page.screenshot({ path: path.join(output, `${name}-${width}.png`) });
    }
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify({ comparisons: widths.length * pairs.length, output }, null, 2));
