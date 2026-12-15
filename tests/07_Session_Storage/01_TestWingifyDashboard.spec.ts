import {test, expect} from '@playwright/test';

test.use(
    {
        storageState: './sessionStorage.json',
        screenshot: 'only-on-failure',
    },
);

test('Wingify Dashboard', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/dashboard?accountId=1316763')
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.pause();
    });