import { test, expect } from "@playwright/test";

// TC-PD-001 - Verify product detail information
test("TC-PD-001 - Verify product detail information", async ({ page }) => {
  await page.goto("https://automationexercise.com/products", {waitUntil: "domcontentloaded",});
  await page.locator(".product-image-wrapper").filter({ hasText: "Blue Top" }).getByRole("link", { name: /View Product/i }).click();
  await expect(page).toHaveURL(/product_details/);
  await expect(page.getByText("Blue Top").first()).toBeVisible();
  await expect(page.getByText("Rs. 500").first()).toBeVisible();
  await expect(page.getByText("Category: Women > Tops")).toBeVisible();
  await expect(page.getByText("Availability:")).toBeVisible();
  await expect(page.getByText("Condition:")).toBeVisible();
  await expect(page.getByText("Brand:")).toBeVisible();
});

// TC-PD-002 - Verify product quantity
test("TC-PD-002 - Verify product quantity", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page
    .locator(".product-image-wrapper")
    .filter({ hasText: "Blue Top" })
    .getByRole("link", { name: /View Product/i })
    .click();

  const quantity = page.locator("#quantity");

  await quantity.fill("2");

  await expect(quantity).toHaveValue("2");
});

// TC-PD-003 - Add product to cart
test("TC-PD-003 - Add product to cart", async ({ page }) => {
  await page.goto("https://automationexercise.com/products", {waitUntil: "domcontentloaded",});
  await page.locator(".product-image-wrapper").filter({ hasText: "Blue Top" }).getByRole("link", { name: /View Product/i }).click();
  await expect(page).toHaveURL(/product_details/);
  await expect(page.getByText("Blue Top").first()).toBeVisible();
  console.log("Current URL:", page.url());
  await expect(page).toHaveURL(/product_details/);
  console.log("Quantity count:",await page.locator("#quantity").count());
  await page.locator("#quantity").fill("2");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByText("Your product has been added to cart.")).toBeVisible();
});

// TC-PD-004 - Verify product in cart
test("TC-PD-004 - Verify product in cart", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page
    .locator(".product-image-wrapper")
    .filter({ hasText: "Blue Top" })
    .getByRole("link", { name: /View Product/i })
    .click();

  await page.locator("#quantity").fill("2");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("link", { name: "View Cart" }).click();

  await expect(page).toHaveURL(/view_cart/);
  await expect(page.getByText("Blue Top").first()).toBeVisible();
  await expect(page.locator("#product-1 .cart_quantity")).toHaveText("2");
});

// TC-PD-005 - Verify product price and total price in cart
test("TC-PD-005 - Verify product price and total price in cart", async ({
  page,
}) => {
  await page.goto("https://automationexercise.com/");
  await page.goto("https://automationexercise.com/products", {
    waitUntil: "domcontentloaded",
  });

  await page
    .locator(".product-image-wrapper")
    .filter({ hasText: "Blue Top" })
    .getByRole("link", { name: /View Product/i })
    .click();

  await expect(page).toHaveURL(/product_details/);

  await page.locator("#quantity").fill("2");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("link", { name: "View Cart" }).click();

  await expect(page.locator("#product-1 .cart_price")).toHaveText("Rs. 500");
  await expect(page.locator("#product-1 .cart_quantity")).toHaveText("2");
  await expect(page.locator("#product-1 .cart_total")).toHaveText("Rs. 1000");
});
