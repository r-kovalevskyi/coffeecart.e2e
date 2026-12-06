import { test, expect } from '@playwright/test';

test.beforeEach('Start test with base url', async ({ page }) => {
await page.goto('laboratory/aria');
})

test('fill email password only', async ({ page }) => {
  await page
    .getByRole('textbox', { name: 'Email адреса' })
    .fill('student@example.com');
  await page.getByLabel('Пароль').fill('secret123');
  await page.getByRole('button', { name: 'Створити профіль' }).click();
  await expect(
    page.getByText('Форма містить помилки. Виправте позначені поля.', {
      exact: true,
    }),
  ).toBeVisible();
});

test('table count', async ({ page }) => {
  const table = page.getByRole('table', { name: 'Користувачі системи' });
  await expect(table).toBeVisible();
  const rows = table.getByRole('row');
  console.log(await rows.count());
  for (let i = 1; i < (await rows.count()); i++) {
  const cells = rows.nth(i).getByRole('cell');
  console.log(await cells.allTextContents());
}
});

test('table has text', async ({ page }) => {
  await expect(page.getByRole('table', { name: 'Користувачі системи' })).toBeVisible();
  await expect(page.getByRole('rowheader').filter({hasText: 'Іван Петренко'})).toBeVisible();
});
