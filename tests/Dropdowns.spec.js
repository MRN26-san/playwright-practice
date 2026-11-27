import{test,expect} from '@playwright/test';

test('handle Dropdowns', async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates");

    await page.locator("[name='username']").fill('Admin');
    await page.locator("[name='password']").fill('admin123');
    await page.locator("[type='submit']").click();
    
    await page.getByRole('link', { name: 'PIM' }).click();

    //click on dropdown
    //await page.waitForTimeout(3000);
   
    const jobTitle = page
    .locator('.oxd-input-group')
    .filter({ hasText: 'Job Title' })
    .locator('.oxd-select-text');

    await jobTitle.click();                                                  // open
    await page.getByRole('option', { name: 'Account Assistant' }).click();  // select
    await expect(jobTitle).toHaveText('Account Assistant');                 // verify

    await page.waitForTimeout(5000);

    //console.log(await page.content());


})