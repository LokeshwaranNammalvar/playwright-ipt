import { test } from '@playwright/test'

test('web table', async({page}) => {
  await page.goto("https://demoqa.com/webtables");
  const table = page.locator('.table-striped tbody tr:nth-child(1)');
  
  // inner text
  const innerTexts = await table.innerText();
  console.log(innerTexts);

  // all inner text
  const allinnerText = await table.allInnerTexts();
  console.log(allinnerText);

  // text content
  const textContents = await table.textContent();
  console.log(textContents);

  // all text content
  const allTextContent = await table.allTextContents();
  console.log(allTextContent);

  const tableRow = await page.locator('.table-striped tbody tr').count();
  console.log(tableRow);

  for(let i=0; i<tableRow; i++)
  {
    let row = await page.locator('.table-striped tbody tr').nth(i).innerText();
    console.log(row);
  }
})