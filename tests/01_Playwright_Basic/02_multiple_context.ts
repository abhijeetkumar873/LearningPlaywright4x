import {chromium} from '@playwright/test';

async function multipleContexts() {
  // Create a browser instance
  let browser = await chromium.launch({headless: false});

    // Create two separate browser contexts

    // context1
  let context1 = await browser.newContext();
  let page1 = await context1.newPage();
  page1.goto('https://practicetestautomation.com/practice-test-login/');
  console.log('Page 1 Title:', await page1.title());

  // context2
  let context2 = await browser.newContext();
  let page2 = await context2.newPage();
  page2.goto('https://practicetestautomation.com/practice-test-login/');
  console.log('Page 2 Title:', await page2.title());

  // Close the browser

  await context1.close();
  await context2.close();
  await browser.close();
}

multipleContexts();