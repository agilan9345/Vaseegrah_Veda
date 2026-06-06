import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/');
  await page.locator('.commonModal__close').click();
  await page.getByRole('textbox', { name: 'From DEL, Delhi Airport India' }).click();
  await page.getByRole('textbox', { name: 'From', exact: true }).fill('Bangalore');
  await page.getByText('Bengaluru, India').click();
  await page.getByRole('textbox', { name: 'To BLR, Bengaluru' }).click();
  await page.getByRole('textbox', { name: 'To', exact: true }).click();
  await page.getByRole('textbox', { name: 'To', exact: true }).fill('Che');
  await page.getByText('MAAChennai, IndiaChennai').click();

  
});