import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  timeout: 150000,
  use: {
    channel: "chrome",
    baseURL: "http://localhost:3126",
    reducedMotion: "reduce",
  },
});
