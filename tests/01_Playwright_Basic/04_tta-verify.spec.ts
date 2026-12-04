import {test, expect} from '@playwright/test';

test('Verify TTA', async ({page}) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
});

test('Verify the TheTestingAcademy works',async ({ page }) => {
      await page.goto("https://sdet.live");
      page.on('console', msg => console.log(msg.text()));
      expect(await page.title()).toBe("The Testing Academy | Learn Software Testing");

});