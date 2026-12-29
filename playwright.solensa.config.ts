import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/solensa",
  fullyParallel: false,
  workers: 1,
  timeout: 360_000,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4178",
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "node qa/solensa-static-preview.mjs",
    url: "http://127.0.0.1:4178",
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
