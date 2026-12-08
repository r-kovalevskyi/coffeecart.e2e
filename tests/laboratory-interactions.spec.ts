import { test, expect } from "@playwright/test";

test.beforeEach("Start test with base url", async ({ page }) => {
  await page.goto("laboratory/interactions");
});

test("check 4 tests and verify counter", async ({ page }) => {
  await page
    .locator('//input[@data-testid="interactions-row-select-1"]')
    .check();
  await expect(
    page.locator('//span[@data-testid="interactions-selected-count"]'),
  ).toContainText("1");  
  await page
    .locator('//input[@data-testid="interactions-row-select-2"]')
    .check();
  await expect(
    page.locator('//span[@data-testid="interactions-selected-count"]'),
  ).toContainText("2");  
  await page
    .locator('//input[@data-testid="interactions-row-select-3"]')
    .check();
  await expect(
    page.locator('//span[@data-testid="interactions-selected-count"]'),
  ).toContainText("3");  
  await page
    .locator('//input[@data-testid="interactions-row-select-4"]')
    .check();
  await expect(
    page.locator('//span[@data-testid="interactions-selected-count"]'),
  ).toContainText("4");
});

test("sort test name by asc", async ({ page }) => {
  await page
    .locator('//button[@data-testid="interactions-sort-name"]')
    .click();
  await expect(
    page.locator('//*[@data-testid="interactions-table"]/tbody/tr[1][@data-testid="interactions-table-row-2"]//*[contains(text(), "Створення статті")]'),
  ).toBeVisible();
});

test("sort test status by asc", async ({ page }) => {
  await page
    .locator('//button[@data-testid="interactions-sort-status"]')
    .click();
  await expect(
page.locator('//*[@data-testid="interactions-table"]/tbody/tr[1][@data-testid="interactions-table-row-2"]//*[contains(text(), "Failed")]'),
  ).toBeVisible();
});

test("sort test duration by longest and shortest", async ({ page }) => {
  await page
    .locator('//button[@data-testid="interactions-sort-duration"]')
    .click();
  await expect(
page.locator('//*[@data-testid="interactions-table"]/tbody/tr[1][@data-testid="interactions-table-row-4"]//*[contains(text(), "0.0")]'),
  ).toBeVisible();
  await page
    .locator('//button[@data-testid="interactions-sort-duration"]')
    .click();
  await expect(
page.locator('//*[@data-testid="interactions-table"]/tbody/tr[1][@data-testid="interactions-table-row-2"]//*[contains(text(), "12")]'),
  ).toBeVisible();
});

test("sort test duration by shortest", async ({ page }) => {
  await page
    .locator('//button[@data-testid="interactions-sort-duration"]')
    .click();
  await expect(
page.locator('//*[@data-testid="interactions-table"]/tbody/tr[1][@data-testid="interactions-table-row-4"]//*[contains(text(), "0.0")]'),
  ).toBeVisible();
});