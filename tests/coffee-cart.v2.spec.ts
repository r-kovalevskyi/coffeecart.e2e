import { test, expect } from "@playwright/test";

const baseUrl = "https://coffee-cart.app"

test.beforeEach("Start test with base url", async ({ page }) => {
  await page.goto(baseUrl);
});

test("Add 3x Americano -> Verify the Counter in Total", async ({ page }) => {
  const americanoDrinkLocator = page.locator('[data-test="Americano"]');
  const orderLocator = page.locator('#app');

  await americanoDrinkLocator.click({
    clickCount: 3,
  });
  await expect(orderLocator).toContainText("Americano x 3");
});

test("Add 3 drinks -> Verify the Amount by Total", async ({ page }) => {
  const americanoDrinkLocator = page.locator('[data-test="Americano"]');
  const espressoDrinkLocator = page.locator('[data-test="Espresso"]');
  const mochaDrinkLocator = page.locator('[data-test="Mocha"]');
  const checkoutLocator = page.locator('[data-test="checkout"]');
  
  await espressoDrinkLocator.click();
  await mochaDrinkLocator.click();
  await americanoDrinkLocator.click();
  await expect(checkoutLocator).toContainText("$25.00");
});

test("Add 3 drinks -> Verify that Extra Mocha cup showed up", async ({
  page,
}) => {
  const espressoDrinkLocator = page.locator('[data-test="Espresso"]');
  const orderLocator = page.locator('#app');

  await espressoDrinkLocator.click({ clickCount: 3 });
  await expect(orderLocator).toContainText(
    "It's your lucky day! Get an extra cup of Mocha for $4.",
  );
});

test("Add 2 drinks -> Enter Name, Email -> Submit the order", async ({
  page,
}) => {
  const espressoMacchiatoDrinkLocator = page.locator('[data-test="Espresso_Macchiato"]');
  const espressoDrinkLocator = page.locator('[data-test="Espresso"]');
  const checkoutLocator = page.locator('[data-test="checkout"]');
  const nameLocator =  page.locator('input#name');
  const emailLocator =  page.locator('input#email');
  const promotionLocator = page.locator('input#promotion')
  const submitLocator = page.locator('button#submit-payment')
  const successMsgLocator = page.locator('div.snackbar.success')

  await espressoDrinkLocator.click();
  await espressoMacchiatoDrinkLocator.click();
  await checkoutLocator.click();
  await nameLocator.fill("customer");
  await emailLocator.fill("customer@email.com");
  await promotionLocator.check();
  await submitLocator.click();
  await expect(successMsgLocator).toBeVisible();
});

test("Add 2x drinks -> Verify the Counter in Cart", async ({ page }) => {
  const americanoDrinkLocator = page.locator('[data-test="Americano"]');
  const flatWhiteDrinkLocator = page.locator('[data-test="Flat_White"]');
  const cartLocator = page.locator('a[href="/cart"]');
  
  await americanoDrinkLocator.click();
  await flatWhiteDrinkLocator.click();
  await expect(cartLocator).toContainText("cart (2)");
});
