import{test, expect} from '@playwright/test';

test('InnerFrames', async ({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frame3 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3'});
    //frame3.locator("input[name='mytext3']").fill('Hello');

    //nested frame
   const form = page
    .frameLocator('[src*="frame_3"]')   // parent frame
    .frameLocator('iframe');            // nested form frame
    //.getByRole('checkbox').first().check();
   // await box.check();

   const checkbox = form.getByRole('checkbox').first();
   await checkbox.click();

    await page.waitForTimeout(5000);





});