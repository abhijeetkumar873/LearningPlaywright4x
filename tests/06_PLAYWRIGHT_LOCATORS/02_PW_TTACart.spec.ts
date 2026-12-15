import{test,expect} from'@playwright/test';

test('validate login credentials',async({page})=>{
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await page.getByRole('textbox', { name: 'username' }).fill('locked_out_user');
    await page.getByRole('textbox', { name: 'password' }).fill('tta_secret');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.getByRole('alert')).toContainText('locked out');

    //expect(await page.getByRole('alert').textContent()).toContain('locked out');

    const alertText = await page.getByRole('alert').textContent();
    console.log(alertText);
    if (process.env.PWDEBUG === '1') {
        await page.pause();
    }

});
