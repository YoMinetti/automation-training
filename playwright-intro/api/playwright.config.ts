import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "**/*.api.ts",
  forbidOnly: !!process.env.CI,
  retries: 0,
  outputDir: "../test-results/api",
  reporter: [["list"], ["html", { outputFolder: "../playwright-report/api", open: "never" }]],
});
