import { test } from '@playwright/test';

test('select drop down', async({page}) => {
  await page.goto("https://demoqa.com/select-menu");
  await page.waitForTimeout(3000);

  // type 1
  await page.locator('//select[@id="oldSelectMenu"]').selectOption('4');
  await page.waitForTimeout(3000);

  // type 2
  await page.locator('//select[@id="oldSelectMenu"]').selectOption({label : 'Indigo'});
  await page.waitForTimeout(3000);

  // type 3
  await page.locator('//select[@id="oldSelectMenu"]').selectOption({index : 0});
  await page.waitForTimeout(3000);

  // Multiple Option by using select tag
  await page.locator('//select[@id="oldSelectMenu"]').selectOption([{label : 'Indigo'}, {index : 3}, '4']);
})

test('general drop down', async({page}) => {
  await page.goto("https://demoqa.com/select-menu");

  await page.locator('//input[@id="react-select-2-input"]').click();
  await page.waitForTimeout(3000);
  await page.getByText('Group 2 and option 1').click();
  await page.waitForTimeout(3000);
})