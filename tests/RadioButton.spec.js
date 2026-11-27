import{test,expect} from '@playwright/test';

test('handle RadioButton', async ({page})=>{

   await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");

   //radio button
   //await page.locator("//input[@value='yellow']").check();
   await page.check("//input[@value='yellow']")
   await expect(page.locator('//input[@value="yellow"]')).toBeChecked;
   //await expect(page.locator('//input[@value="yellow"]').isChecked()).toBeTruthy();

   const isYellowChecked = await page.locator('//input[@value="yellow"]').isChecked();
   await expect(isYellowChecked).toBeTruthy();

   const isGreenChecked = await page.locator('//input[@value="Green"]').isChecked();
   await expect(isGreenChecked).toBeFalsy();

   await page.waitForTimeout(5000); 
   





})