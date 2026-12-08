import{test,expect}from'@playwright/test';
test('TTA Assignment',async({page})=>{
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    page.locator('#btn-make-appointment').click();
    await page.locator('#txt-username').fill('John Doe');
    await page.locator('#txt-password').fill('ThisIsNotAPassword');
    await page.locator('#btn-login').click();
    await page.waitForTimeout(2000);
    //expect(page.locator('#make-appointment')).toHaveText('Make Appointment');
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toHaveText('Make Appointment');
    await page.locator('#txt_visit_date').click();


    // await page.locator('//div[@class="datepicker-days"]//td[contains(text(),"29")]').click();

    //await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
    await page.getByRole('cell', { name: '10' }).click();
    await page.locator('#txt_comment').fill('This is a comment for the appointment.');
    await page.waitForTimeout(5000);


    


});