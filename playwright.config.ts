import { defineConfig } from 'playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: ['**/*.spec.ts'],
  use: {
    screenshot: 'only-on-failure',
    ignoreHTTPSErrors: true,
  },
  outputDir: './test-results',
  snapshotDir: './screenshots',
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});
