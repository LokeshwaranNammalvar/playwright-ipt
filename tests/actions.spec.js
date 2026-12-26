import { test } from '@playwright/test'

test('mouse action', async({page}) => {
  await page.goto("https://demoqa.com/buttons");

  // left click:
  // await page.locator('//button[@id="FAZ1P"]').click();

  // right click:
  await page.locator('//button[@id="rightClickBtn"]').click({button : 'right'});
  await page.waitForTimeout(3000);

  // double click:
  await page.locator('//button[@id="doubleClickBtn"]').dblclick();
  await page.waitForTimeout(3000);
})

test('drag and drop', async({page}) => {
  await page.goto('https://demoqa.com/dragabble');
  await page.locator('//button[@id="draggableExample-tab-axisRestriction"]').click();
  let from = page.locator('//div[@id="restrictedX"]');
  let to = page.locator('//div[@id="restrictedY"]');
  await from.dragTo(to);
})

test('scroll', async({page}) => {
  await page.goto("https://demoqa.com/dragabble");
  await page.waitForTimeout(3000);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(3000);
})

test('keyboard', async({page}) => {
  await page.goto("https://www.amazon.in/");
  // await page.locator('//input[@id="twotabsearchtextbox"]').fill('Iphone 18 pro');
  await page.locator('//input[@id="twotabsearchtextbox"]').type('Iphone 18 pro');
  await page.waitForTimeout(3000);
})

test('amazon', async({page}) => {
  await page.goto('https://www.amazon.in/');
  await page.locator('//input[@id="twotabsearchtextbox"]').type('Iphone 18 pro max');
  await page.locator('//input[@id="twotabsearchtextbox"]').press('Control+A');
  await page.locator('//input[@id="twotabsearchtextbox"]').press('Backspace');
  await page.locator('//input[@id="twotabsearchtextbox"]').type('Iphone 16 pro max');
})