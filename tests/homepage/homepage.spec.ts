import { test, expect } from "@playwright/test";

test("TC-HP-001 - Verify homepage navigation", async ({ page }) => {
  await page.goto("https://automationexercise.com/");

  await expect(page).toHaveTitle("Automation Exercise");
  await expect(
    page.getByAltText("Website for automation practice"),
  ).toBeVisible();
});