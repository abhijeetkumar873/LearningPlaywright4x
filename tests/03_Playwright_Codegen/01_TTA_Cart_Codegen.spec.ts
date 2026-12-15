import { test, expect } from '@playwright/test';


test.describe('Login Scenario of TTA cart', () => {
    test('test Login Successful ', async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login/');
        await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).fill('student');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
        await page.getByRole('button', { name: 'Submit' }).click();
        await page.getByRole('link', { name: 'Log out' }).click();
    });
    test('test Login Unsuccessful ', async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login/');
        await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).fill('student');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('Password1234');
        await page.getByRole('button', { name: 'Submit' }).click();
        await expect(page.locator('#error')).toContainText('Your username is invalid!');
    });
})
