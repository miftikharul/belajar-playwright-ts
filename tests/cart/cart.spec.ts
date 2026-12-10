import { test, expect } from "@playwright/test";

// TC-CART-001 - Verify cart page navigation
test("TC-CART-001 - Verify cart page navigation", async ({ page }) => {
  await page.goto("https://automationexercise.com/");
  await page.getByRole("link", { name: "Cart" }).click();

  await expect(page).toHaveURL(/view_cart/);
  await expect(page.getByText("Cart is empty!")).toBeVisible();
});

// TC-CART-002 - Verify cart product information
test("TC-CART-002 - Verify cart product information", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page.locator(".product-image-wrapper")
    .filter({ hasText: "Blue Top" })
    .getByRole("link", { name: /View Product/i })
    .click();

  await page.locator("#quantity").fill("1");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("link", { name: "View Cart" }).click();

  await expect(page.getByText("Blue Top").first()).toBeVisible();
  await expect(page.locator("#product-1 .cart_price")).toHaveText("Rs. 500");
  await expect(page.locator("#product-1 .cart_quantity")).toHaveText("1");
});

// TC-CART-003 - Verify product quantity in cart
test("TC-CART-003 - Verify product quantity in cart", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page.locator(".product-image-wrapper")
    .filter({ hasText: "Blue Top" })
    .getByRole("link", { name: /View Product/i })
    .click();

  await expect(page).toHaveURL(/product_details/);

  await page.locator("#quantity").fill("3");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("link", { name: "View Cart" }).click();

  await expect(page.locator("#product-1 .cart_quantity")).toHaveText("3");
  await expect(page.locator("#product-1 .cart_total")).toHaveText("Rs. 1500");
});

// TC-CART-004 - Remove product from cart
test("TC-CART-004 - Remove product from cart", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");
  await page.locator(".product-image-wrapper").filter({ hasText: "Blue Top" }).getByRole("link", { name: /View Product/i }).click();
  await expect(page).toHaveURL(/product_details/);
  await expect(page.locator("#quantity")).toBeVisible();
  await page.locator("#quantity").fill("1");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByText("Your product has been added to cart.")).toBeVisible();
  await page.getByRole("link", { name: "View Cart" }).click();
  await expect(page).toHaveURL(/view_cart/);
  await page.locator("#product-1 .cart_quantity_delete").click();
  await expect(page.getByText("Cart is empty!")).toBeVisible();
});

// TC-CART-005 - Verify empty cart
test("TC-CART-005 - Verify empty cart", async ({ page }) => {
  await page.goto("https://automationexercise.com/products");

  await page.locator(".product-image-wrapper")
    .filter({ hasText: "Blue Top" })
    .getByRole("link", { name: /View Product/i })
    .click();

  await expect(page).toHaveURL(/product_details/);

  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("link", { name: "View Cart" }).click();
  await page.locator("#product-1 .cart_quantity_delete").click();

  await expect(page.getByText("Cart is empty!")).toBeVisible();
});