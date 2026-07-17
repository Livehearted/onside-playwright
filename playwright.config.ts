import "dotenv/config";
import { defineConfig, devices } from "@playwright/test";
import { runtimeConfig } from "./src/config/runtime.config";

const desktopDevices = {
  chromium: devices["Desktop Chrome"],
  firefox: devices["Desktop Firefox"],
  webkit: devices["Desktop Safari"]
} as const;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["list"],
    ["allure-playwright", { resultsDir: "allure-results", detail: true, suiteTitle: false }]
  ],
  use: {
    baseURL: runtimeConfig.baseUrl,
    headless: false,
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },
  projects: [
    {
      name: runtimeConfig.browser,
      use: {
        ...desktopDevices[runtimeConfig.browser],
        browserName: runtimeConfig.browser
      }
    }
  ]
});
