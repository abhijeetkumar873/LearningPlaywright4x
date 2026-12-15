import { test, expect } from '@playwright/test';

test.use({ screenshot: 'off', video: 'off', trace: 'off' });

test(' Login bstackdemo with Username and password @epic', async ({ page }) => {
  let stepNumber = 0;

  async function stepWithScreenshot<T>(title: string, action: () => Promise<T>): Promise<T> {
    const screenshotName = `step-${stepNumber++}-screenshot`;
    return test.step(title, async step => {
      try {
        return await action();
      } finally {
        const screenshot = await page.screenshot();
        await step.attach(screenshotName, { body: screenshot, contentType: 'image/png' });
      }
    });
  }

  await stepWithScreenshot('1. Open the sign-in page', async () => {
    await page.goto('https://bstackdemo.com/signin');
  });
  await stepWithScreenshot('2. Select the username', async () => {
    await page.locator('div').filter({ hasText: /^Select Username$/ }).nth(1).click();
    await page.getByText('demouser', { exact: true }).click();
  });

  await stepWithScreenshot('3. Select the password', async () => {
    await page.getByText('Select Password', { exact: true }).click();
    await page.getByText('testingisfun99', { exact: true }).click();
  });

  await stepWithScreenshot('4. Click the Log In button', async () => {
    await page.getByRole('button', { name: 'Log In' }).click();
  });

  await stepWithScreenshot('5. Select a product and add it to the cart', async () => {
    await page.locator('[id="1"]').getByText('Add to cart').click();
  });

  await stepWithScreenshot('6. Click Checkout', async () => {
    await page.getByText('Checkout').click();
  });

  await stepWithScreenshot('7. Enter the first name', async () => {
    await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  });

  await stepWithScreenshot('8. Enter the last name', async () => {
    await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
  });

  await stepWithScreenshot('9. Enter the address', async () => {
    await page.getByRole('textbox', { name: 'Address' }).fill('123 Test Street');
  });

  await stepWithScreenshot('10. Enter the state or province', async () => {
    await page.getByRole('textbox', { name: 'State/Province' }).fill('CA');
  });

  await stepWithScreenshot('11. Enter the postal code', async () => {
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('12345');
  });

  await stepWithScreenshot('12. Click Submit', async () => {
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  await stepWithScreenshot('13. Verify the order confirmation', async () => {
    await expect(page.locator('[data-test="shipping-address-heading"]'))
      .toContainText('Your Order has been successfully placed.');
  });
});
