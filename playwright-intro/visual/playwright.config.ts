import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

export default defineConfig({
  testDir: ".",
  testMatch: "acme.visual.ts",
  timeout: 120_000,
  retries: 0,
  reporter: "list",
  outputDir: "../test-results/visual",
  use: { browserName: "chromium", viewport: { width: 1280, height: 800 } },
});
