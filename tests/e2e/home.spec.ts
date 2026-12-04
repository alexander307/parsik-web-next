import { test, expect } from "@playwright/test";

test("главная страница загружается и содержит заголовок", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Next\.js App/);
  await expect(page.locator("h1")).toContainText("Next.js is ready");
});

test("страница 404 возвращает статус 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist-xyz");
  expect(response?.status()).toBe(404);
});
