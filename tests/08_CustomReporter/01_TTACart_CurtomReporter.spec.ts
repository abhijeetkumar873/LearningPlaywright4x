import { test, expect } from '@playwright/test';

test.use({ screenshot: 'off', video: 'off', trace: 'off' });

test('TTA Cart locked_out_user @epic', async ({ page }) => {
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

  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await stepWithScreenshot('1. Enter username', async () => {
    await page.getByPlaceholder('Username', { exact: true }).fill('locked_out_user');
  });

  await stepWithScreenshot('2. Enter password', async () => {
    await page.getByRole('textbox', { name: 'Password' }).fill('tta_secret');
  });

  await stepWithScreenshot('3. Click the Login button', async () => {
    await page.getByRole('button', { name: 'Login' }).click();
  });

  const errorMessage = await stepWithScreenshot('4. Fetch the error message', async () => {
    const alert = page.getByRole('alert');
    await expect(alert).toBeVisible();
    return alert.innerText();
  });

  await stepWithScreenshot('5. Verify the error message', async () => {
    expect(errorMessage).toBe('Epic sadface: Sorry, this user has been locked out.');
  });
});
