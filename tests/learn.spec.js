import {test} from '@playwright/test'

test('title', async({page}) => {
  await page.goto("https://www.flipkart.com/");
  await page.waitForTimeout(3000);
  await page.screenshot({path : 'Screenshot/flipkart.jpeg'});
  await page.goto("https://www.agaram.in/");
  await page.waitForTimeout(3000);
  const agaram = await page.url();
  console.log(agaram);
  await page.goto("https://www.redbus.in/");
  await page.screenshot({path : 'Screenshot/redbus.png'});
  // await page.goBack();
  // await page.goBack();
  // await page.goForward();
  await page.reload();
  await page.waitForTimeout(3000);
  let websiteUrl = await page.url();
  console.log(websiteUrl);

  const websiteTitle = await page.title();
  console.log(websiteTitle);
})