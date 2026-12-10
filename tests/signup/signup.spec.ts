import { test, expect } from "@playwright/test";

test("TC-SIGN-001 - Register with valid information", async ({ page }) => {
  await page.goto("https://automationexercise.com/");
  await page.getByRole("link", { name: "Signup / Login" }).click();
  await expect(page.getByText("New User Signup!")).toBeVisible();
  await expect(page.getByPlaceholder("Name")).toBeVisible();
  await expect(page.locator('[data-qa="signup-email"]')).toBeVisible();

  await page.getByPlaceholder("Name").fill("QA Tester");

  const uniqueEmail = `qa.tester.${Date.now()}@example.com`;
  await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);

  await page.getByRole("button", { name: "Signup" }).click();
  await expect(page.getByText("ENTER ACCOUNT INFORMATION")).toBeVisible();

  await page.locator("#id_gender1").check();
  await page.locator('[data-qa="password"]').fill("password123");
  await page.locator('[data-qa="days"]').selectOption("1");
  await page.locator('[data-qa="months"]').selectOption("1");
  await page.locator('[data-qa="years"]').selectOption("2000");

  await page.getByLabel("Sign up for our newsletter!").check();
  await page.getByLabel("Receive special offers from our partners!").check();

  await page.locator('[data-qa="first_name"]').fill("QA");
  await page.locator('[data-qa="last_name"]').fill("Tester");
  await page.locator('[data-qa="company"]').fill("QA Company");
  await page.locator('[data-qa="address"]').fill("123 QA Street");
  await page.locator('[data-qa="address2"]').fill("Suite 456");
  await page.locator('[data-qa="country"]').selectOption("Singapore");
  await page.locator('[data-qa="state"]').fill("West Java");
  await page.locator('[data-qa="city"]').fill("Depok");
  await page.locator('[data-qa="zipcode"]').fill("16424");
  await page.locator('[data-qa="mobile_number"]').fill("081234567890");

  await page.getByRole("button", { name: "Create Account" }).click();
  await expect(page.getByText("ACCOUNT CREATED!")).toBeVisible();

  await page.locator('[data-qa="continue-button"]').click();
  await expect(page).toHaveURL("https://automationexercise.com/");
});