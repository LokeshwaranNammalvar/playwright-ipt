import {test} from '@playwright/test'

test('js alert', async({page}) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    dialog.accept();

    const msg = dialog.message();
    console.log("alert message : ", msg);

    const alerttype = dialog.type();
    console.log("alert type : ", alerttype);
  })

  await page.locator('//button[@id="alertButton"]').click();
})

test('confirm alert', async({page}) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async popup => {

    await page.waitForTimeout(3000);

    popup.dismiss();
    
    const msg = popup.message();
    console.log(msg);

    const types = popup.type();
    console.log(types);
  })
  await page.locator('//button[@id="confirmButton"]').click();
  await page.waitForTimeout(3000);
})

test('prompt alert', async({page}) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async prompt => {
    await page.waitForTimeout(3000);

    prompt.accept('Playwright');

    const messages = prompt.message();
    console.log(messages);

    const type = prompt.type();
    console.log(type);
  })
  await page.locator('//button[@id="promtButton"]').click();
  await page.waitForTimeout(3000);
})

test('all type', async({page}) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async dialog => {

    const type = await dialog.type();
    const message = await dialog.message();

    console.log(type);
    console.log(message);
    
    if(type == 'alert')
    {
      await dialog.accept();
    }
    else if(type == 'confirm')
    {
      await dialog.dismiss();
    }
    else if(type == 'prompt')
    {
      await dialog.accept("SDET course");
    }
    else 
    {
      await dialog.dismiss();
    }
  })

  await page.locator('//button[@id="alertButton"]').click();
  await page.locator('//button[@id="confirmButton"]').click();
  await page.locator('//button[@id="promtButton"]').click();
})

test('general alert', async({page}) => {
  await page.goto("https://www.flipkart.com/");
  
  await page.waitForTimeout(3000);

  try
  {
    await page.locator('//span[@class="b3wTlE"]').click();
  }
  catch
  {
    console.log("Popup is not displayed");
  }

  await page.waitForTimeout(3000);
})