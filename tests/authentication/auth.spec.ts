import { test, expect } from "@playwright/test";
import "dotenv/config";

test("TC-AUTH-001 - Verify login with invalid credentials", async ({ page }) => {
  await page.goto("https://automationexercise.com/login");

  await expect(page.getByText("Login to your account")).toBeVisible();

  await page.getByPlaceholder("Email Address").first().fill("email@example.com");
  await page.getByPlaceholder("Password").first().fill("password123");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(
    page.getByText("Your email or password is incorrect!"),
  ).toBeVisible();
});

test("TC-AUTH-002 - Verify login with valid credentials", async ({ page }) => {
  await page.goto("https://automationexercise.com/login");

  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;

  if (!email || !password) {
    throw new Error("TEST_EMAIL dan TEST_PASSWORD harus diatur");
  }

  await page.getByPlaceholder("Email Address").first().fill(email);
  await page.getByPlaceholder("Password").first().fill(password);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText(/Logged in as/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Logout" })).toBeVisible();
});