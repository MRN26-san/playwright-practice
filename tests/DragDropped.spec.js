import{test, expect} from '@playwright/test';

test('Drag and Drop', async ({page})=>{

    await page.goto('https://jqueryui.com/droppable/');

    const frame = page.frameLocator('iframe.demo-frame');

    await frame.locator('#draggable').dragTo(frame.locator('#droppable'));

    await expect(frame.locator('#droppable')).toHaveText('Dropped!');

   /* await page.goto('http://dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html');

    await page.getByText('Oslo', { exact: true }).dragTo(page.getByText('Norway', { exact: true }));
    await page.getByText('Stockholm', { exact: true }).dragTo(page.getByText('Sweden', { exact: true }));
    await page.getByText('Washington', { exact: true }).dragTo(page.getByText('United States', { exact: true }));*/

    await page.waitForTimeout(5000);

 });