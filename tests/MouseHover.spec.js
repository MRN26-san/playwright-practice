import{test, expect} from '@playwright/test';

test('DatePicker', async ({page})=>{

    await page.goto('https://demoqa.com/menu');

    const mainItem= await page.locator('//a[normalize-space()="Main Item 2"]');
    //const mac = await page.locator('//a[normalize-space()="Mac (1)"]');

    //move hover
    //await mainItem.hover(); //working code
    await page.getByText('Main Item 2').hover();         // move the mouse over the option
    //await mac.hover();
    await expect(page.getByText('Sub Item').first()).toBeVisible();   // submenu appears

    //await page.waitForTimeout(5000);
})