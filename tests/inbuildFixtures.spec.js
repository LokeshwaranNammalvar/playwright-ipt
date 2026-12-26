import {test} from '@playwright/test'

test('inbuild', async({browser}) => {
  const context1 = await browser.newContext({
    recordVideo : {
      dir : 'screenrecord/'
    }
  });
  const page1 = await context1.newPage();
  await page1.goto("https://www.amazon.in/");

  const page2 = await context1.newPage();
  await page2.goto("https://www.flipkart.com/");

  const page3 = await context1.newPage();
  await page3.goto("https://www.redbus.in/");

  const context2 = await browser.newContext();
  const agaram = await context2.newPage();
  await agaram.goto("https://www.agaram.in/");
})