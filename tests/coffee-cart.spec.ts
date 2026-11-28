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

test("Add 2 drinks -> Enter Name, Email -> Submit the order", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.getByRole("textbox", { name: "Name" }).fill("customer");
  await page.getByRole("textbox", { name: "Email" }).fill("customer@email.com");
  await page.getByRole("checkbox", { name: "Promotion checkbox" }).check();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByRole("button", { name: "Thanks for your purchase." })).toBeVisible();
});

test("Add 2x drinks -> Verify the Counter in Cart", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Americano"]').click();
  await page.locator('[data-test="Flat_White"]').click();
  await expect(page.getByRole("link", { name: "Cart page" })).toContainText(
    "cart (2)",
  );
});
