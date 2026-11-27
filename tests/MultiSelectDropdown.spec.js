import{test,expect} from '@playwright/test';

test('handle Dropdowns', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //select multiple options from multi select dropdown

    //await page.selectOption('#colors', ['Green','Red']);

    //Assertions
    //1) check total number of options in dropdown
  /*  const test = await page.locator('#colors option')
    await expect(test).toHaveCount(7);*/

    //2) check total number of options in dropdown using JS query
   const test = await page.$$('#colors option')
   console.log("Number options=", test.length);
   

    await page.waitForTimeout(5000);
})