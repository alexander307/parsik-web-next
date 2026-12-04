import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4319";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    browserName: "chromium",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 4319",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
