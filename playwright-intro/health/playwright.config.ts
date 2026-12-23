import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.health.ts',
  forbidOnly: true,
  retries: 0,
  outputDir: '../test-results/health',
  reporter: [['list'], ['html', { outputFolder: '../playwright-report/health', open: 'never' }]],
});
