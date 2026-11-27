import{test, expect} from '@playwright/test';

test('Keyboard', async ({page})=>{

    await page.goto('https://demoqa.com/text-box');

    const text1 = await page.locator('#currentAddress');
    const text2 = await page.locator('#permanentAddress');

    await text1.fill('Mumbai');

    //ctrl + A  Select the text
    await page.keyboard.press('Control+A');

    //Ctrl + C  Copy the text
    await page.keyboard.press('Control+C');

    //Tab
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    //Ctrl + V paste the text
    await page.keyboard.press('Control+V');

    await expect(text2).toHaveValue('Mumbai');   // check the result


    await page.waitForTimeout(5000);


});