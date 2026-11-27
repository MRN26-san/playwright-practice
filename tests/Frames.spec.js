import {test,expect} from '@playwright/test';

test('Frames', async ({page})=>{ 

    await page.goto('https://ui.vision/demo/webtest/frames/');

    //total frames
    const allframes = page.frames();
    console.log("number = ", allframes.length);

    //approach 1: using name or url of the page
   // const var =await page.frame('name'); //if name is present
   const frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
   await frame1.fill("[name='mytext1']",'Hello');
    
   //approach 2 - using frame locator 
   /* const inputBox = page.frameLocator('[src*="frame_1"]').locator("[name='mytext1']");
    await inputBox.fill('hi');
    await expect(inputBox).toHaveValue('hi');*/
   
    await page.waitForTimeout(5000);


});