import { defineConfig } from "@playwright/test";

export default defineConfig({
  testMatch: "login.local.ts",
  outputDir: "../test-results/local-acme",
  reporter: [["list"], ["html", { outputFolder: "../playwright-report/local-acme", open: "never" }]],
  use: { browserName: "chromium", viewport: { width: 1280, height: 800 } },
});
