import{test,expect} from '@playwright/test';

test('Assertion', async({page})=>{
        await page.goto('https://demoqa.com/');

        //Page has a URL
        await expect(page).toHaveURL('https://demoqa.com/');

        //Page has a title
        const title = page.locator("//a[@href='https://demoqa.com']//img");
        expect(title).toBeVisible;
       
        //page has logo using xpath
        const logo = page.locator("Elements");
        await expect(logo).toBeChecked();

        //page has disable - control enable
        //const id = page.locator("//input[@id='user-name']");
       // await expect(id).toBeEnabled();

        //const searchBox = await page.locator('#small-searchterms');
        //await expect(searchBox).toBeEnabled;

        //const gender=await page.locator('#gender-female').click();
        //await page.waitForSelector('#gender-female');
        //await page.locator('#gender-female').click()
        //await gender.click()
        //await expect(gender).tobe


    })