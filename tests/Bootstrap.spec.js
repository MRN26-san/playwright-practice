import{test,expect} from '@playwright/test';
test('handle Bootstrap', async ({page})=>{

    await page.goto("https://www.jquery-az.com/boots/demo.php?ex=63.0_2");




    await page.waitForTimeout(5000)
    })
    
