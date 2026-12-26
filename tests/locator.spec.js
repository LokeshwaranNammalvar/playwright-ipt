import {test} from '@playwright/test'

test('locator', async({page}) => {
  await page.goto("https://www.saucedemo.com/");
  await page.locator('#user-name').fill('error_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('[data-test$="n"]').click();
  await page.waitForTimeout(3000);
})

test('login page', async({page}) => {
  await page.goto("https://www.saucedemo.com/");
  await page.locator('//input[@id="user-name"]').fill('erro_user');
  await page.locator('//input[@id="password"]').fill('secret_user');
  await page.locator('//input[@name="login-button"]').click();
  await page.waitForTimeout(3000);
})