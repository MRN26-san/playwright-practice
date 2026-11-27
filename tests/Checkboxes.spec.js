import{test,expect} from '@playwright/test';

test('handle Checkboxes', async ({page})=>{

await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");   

//single checkboxes
//await page.locator("//input[@value='option-2' and @type='checkbox']").check();
/*await page.check("//input[@value='option-2' and @type='checkbox']");

await expect(page.locator("//input[@value='option-2' and @type='checkbox']")).toBeChecked();
await expect(page.locator("//input[@value='option-2' and @type='checkbox']").isChecked()).toBeTruthy();
await expect(page.locator("//input[@value='option-2' and @type='checkbox']").isChecked()).toBeFalsy();*/

//multiple checkboxes
const checkboxlocator=[
        "//input[@value='option-1' and @type='checkbox']",
        "//input[@value='option-3' and @type='checkbox']",
        "//input[@value='option-4' and @type='checkbox']"
];
for(const locator of checkboxlocator){
    await page.locator(locator).check();
}
for(const locator of checkboxlocator) //unselect multiple checkboxes which are already checked
    {

    if(await page.locator(locator).isChecked())
    {
        await page.locator(locator).uncheck();

    }
    
}
await page.waitForTimeout(7000); 

})