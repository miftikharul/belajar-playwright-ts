import { test, expect } from "@playwright/test";

test("TC-PROD-001 - Search product with valid keyword", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page.locator("#search_product").fill("Blue Top");
  await page.locator("#submit_search").click();

  await expect(page.getByText("Searched Products")).toBeVisible();
  await expect(page.getByText("Blue Top").first()).toBeVisible();
});

test("TC-PROD-002 - Search product with partial keyword", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page.locator("#search_product").fill("Blue");
  await page.locator("#submit_search").click();

  await expect(page.getByText("Searched Products")).toBeVisible();
  await expect(page.getByText("Blue Top").first()).toBeVisible();
});

test("TC-PROD-003 - Search product with non-existing keyword", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page.locator("#search_product").fill("xyznonexistent123");
  await page.locator("#submit_search").click();

  await expect(page.getByText("Searched Products")).toBeVisible();
  await expect(
    page.locator(".features_items .product-image-wrapper"),
  ).toHaveCount(0);
});