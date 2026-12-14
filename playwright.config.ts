import { defineConfig, devices } from "@playwright/test";

const port = 3200; // not 3000, so a dev server you already have open isn't reused by mistake

// channel "chrome" drives the installed Google Chrome, so no Playwright browser download is needed.
export default defineConfig({
  testDir: "e2e",
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://localhost:${port}` },
  projects: [
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
  ],
  webServer: { command: `npm run dev -- -p ${port}`, url: `http://localhost:${port}`, reuseExistingServer: !process.env.CI, timeout: 120_000 },
});
