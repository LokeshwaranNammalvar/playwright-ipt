import { test, expect } from '@playwright/test'

test('assertion', async({page}) => {
  await page.goto("https://www.saucedemo.com/");
  await expect(page.locator('//input[@id="login-button"]')).toBeVisible();
  await expect(page.locator('//h4[text() = "Password for all users:"]')).toHaveText("Password for all users:");
  await expect(page.locator('//h4[text() = "Password for all users:"]')).toContainText('all');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.locator('//input[@id="login-button"]')).toBeEnabled();
  // await expect(page.locator('//input[@id="login-button"]')).toBeDisabled();
  
})