import{test, expect} from '@playwright/test';

test('Mouse Right button', async ({page})=>{

    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

    //option 1. to click mouse right click
    /* the page shows an alert after you choose a menu item
    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('clicked: copy');
        await dialog.accept();
    });

    // right click the button (this class matches only the button)
    await page.locator('.context-menu-one').click({ button: 'right' });

    // choose "Copy" inside the opened menu only
    const menu = page.locator('.context-menu-list');
    await expect(menu).toBeVisible();
    await menu.getByText('Copy', { exact: true }).click();*/

    // option 2. another option for right click
    const button=await page.locator('//span[@class="context-menu-one btn btn-neutral"]')
    await button.click({button:'right'});

    await page.waitForTimeout(5000)
})  