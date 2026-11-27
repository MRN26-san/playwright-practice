import{test,expect} from '@playwright/test';

test('handle inputBox', async ({page})=>{

   await page.goto('https://practicetestautomation.com/practice-test-login/');
  // await page.locator("//h1[normalize-space()='Register']")

   //input firstname
   await expect(page.locator('label:has-text("Username")')).toBeVisible();
   //await expect(page.locator('label:has-text("Username")')).toBeEmpty();
   await expect(page.locator('label:has-text("Username")')).toBeEditable();
   await expect(page.locator('label:has-text("Username")')).toBeEnabled();

   await page.locator('label:has-text("Username")').fill('student');

   await page.waitForTimeout(5000);


})