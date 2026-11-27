import{test, expect} from '@playwright/test';

test('Drag and Drop', async ({page})=>{

await page.goto('https://demoqa.com/droppable');

   const simpleTab = page.getByRole('tabpanel', { name: 'Simple' });

    const drag1= await simpleTab.locator('#draggable');
    const drop1= await simpleTab.locator('#droppable');

    await drag1.hover();                       // lets the page set up dragging
    await drop1.hover();                       // lets the page set up dropping
    await drag1.hover();                       // go back to the box to drag
    
    const dropBox = await drop1.boundingBox();

    await page.mouse.down();
    await page.mouse.move(
        dropBox.x + dropBox.width / 2,
        dropBox.y + dropBox.height / 2,
        { steps: 15 }                          // slow, small moves
    );
    await page.mouse.up();

    await expect(drop1).toHaveText('Dropped!');
    //console.log('droppable count =', await page.locator('#droppable').count());

    //await page.waitForTimeout(5000);

})