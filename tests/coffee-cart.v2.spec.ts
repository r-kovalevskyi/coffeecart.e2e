import { test, expect } from "@playwright/test";

test("Add 3x Americano -> Verify the Counter in Total", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Americano"]').click({
    clickCount: 3,
  });
  await expect(page.locator("#app")).toContainText("Americano x 3");
});

test("Add 3 drinks -> Verify the Amount by Total", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Mocha"]').click();
  await page.locator('[data-test="Americano"]').click();
  await expect(page.locator('[data-test="checkout"]')).toContainText("$25.00");
});

test("Add 3 drinks -> Verify that Extra Mocha cup showed up", async ({
  page,
}) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click({ clickCount: 3 });
  await expect(page.locator("#app")).toContainText(
    "It's your lucky day! Get an extra cup of Mocha for $4.",
  );
});

test("Add 2 drinks -> Enter Name, Email -> Submit the order", async ({
  page,
}) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator("input#name").fill("customer");
  await page.locator("input#email").fill("customer@email.com");
  await page.locator("input#promotion").check();
  await page.locator("button#submit-payment").click();
  await expect(page.locator("div.snackbar.success")).toBeVisible();
});

test("Add 2x drinks -> Verify the Counter in Cart", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Americano"]').click();
  await page.locator('[data-test="Flat_White"]').click();
  await expect(page.locator('a[href="/cart"]')).toContainText("cart (2)");
});
