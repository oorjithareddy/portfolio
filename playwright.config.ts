import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3100",
    launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-proxy-server"] },
  },
  webServer: process.env.BASE_URL ? undefined : { command: "npx next start -p 3100", port: 3100, reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
