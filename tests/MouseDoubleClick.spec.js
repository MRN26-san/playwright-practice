import{test, expect} from '@playwright/test';
import { text } from 'node:stream/consumers';

test('Mouse Double Click', async ({page})=>{

    await page.goto('https://demoqa.com/buttons');

    const doubleButton=  await page.locator('//button[@id="doubleClickBtn"]')

    //double click
    
    const t2=await page.locator('#doubleClickBtn');
    await t2.dblclick();

    const msg= await page.locator('#doubleClickMessage');
    await expect(msg).toHaveText('You have done a double click');

    const text=await msg.innerText();
    console.log("After double click =",text);

    await page.waitForTimeout(5000);

})