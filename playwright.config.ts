import { defineConfig, devices } from '@playwright/test';

// Browser tests run against the built site, served by a plain static file server
// under the GitHub Pages base path (spec 002 R3, R6). Run the build first.
const PORT = 4321;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}/system-design-shown/`,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'bash scripts/serve-static.sh',
    url: `http://127.0.0.1:${PORT}/system-design-shown/`,
    reuseExistingServer: false,
  },
});
