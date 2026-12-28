import { defineConfig, devices } from '@playwright/test'

// Runs the examples of the built site in Chromium, Firefox and WebKit (Safari).
export default defineConfig({
  testDir: 'tests',
  testMatch: /zz-diagnose/, // Temporary, together with zz-diagnose.spec.js
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173/native-controls/',
    trace: 'off',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    // Playwright's Chromium can lag behind Chrome. The installed Google Chrome
    // of the CI runner covers the newest features, such as HTML-in-Canvas.
    ...(process.env.CI ? [{ name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }] : []),
  ],
  webServer: {
    command: 'npm run build && npx vitepress preview --port 4173',
    url: 'http://localhost:4173/native-controls/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
