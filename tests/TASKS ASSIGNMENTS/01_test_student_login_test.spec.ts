import {test, expect} from '@playwright/test';

test('validate login credentials', async({page})=>{
    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
    await page.locator('#email').fill('student@example.com');
    await page.locator('#password').fill('Password123');
    await page.locator('//button[@data-testid="login-button"]').click();
    await page.waitForTimeout(2000);
});
    