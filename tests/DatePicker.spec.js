import{test, expect} from '@playwright/test';

test('DatePicker', async ({page})=>{

    await page.goto('https://jqueryui.com/datepicker/');

     
    await page.getByRole('link', { name: 'Display month & year menus' }).click();

    /*const frame = page.frameLocator('iframe.demo-frame');
    const dateInput = frame.locator('#datepicker');
    const yearSelect = frame.locator('select.ui-datepicker-year');

    // keep trying until the new demo has loaded and the calendar shows its dropdowns
    await expect(async () => {
        await dateInput.click();
        await expect(yearSelect).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 15000 });

    await yearSelect.selectOption('2025');
    await frame.locator('select.ui-datepicker-month').selectOption('Feb');
    await frame.getByRole('link', { name: '16', exact: true }).click();

    await expect(dateInput).toHaveValue('02/16/2025');*/

    //1. Type the date with fill() (simplest). It works when the input accepts typing, as the jQuery UI one does:

/*await page.goto('https://jqueryui.com/datepicker/');

const frame = page.frameLocator('iframe.demo-frame');
const dateInput = frame.locator('#datepicker');

await dateInput.fill('02/16/2025');
await expect(dateInput).toHaveValue('02/16/2025');*/

///2. Use the dropdowns with selectOption. This needs the month and year dropdown demo, with no loop:

    const frame = page.frameLocator('iframe.demo-frame');
    const dateInput = frame.locator('#datepicker');
    const title = frame.locator('.ui-datepicker-title');
    const prev = frame.locator('.ui-datepicker-prev');
    const next = frame.locator('.ui-datepicker-next');

    await dateInput.click();
    //await expect(title).toBeVisible();

    const target = new Date('1 February 2025');

    for (let clicks = 0; clicks < 60; clicks++) {
        const text = (await title.innerText()).replace(/\s+/g, ' ').trim();
        const shown = new Date(`1 ${text}`);
        console.log(`#${clicks} calendar shows: "${text}"`);

        if (isNaN(shown)) throw new Error(`Cannot read the month from: "${text}"`);
        if (shown.getTime() === target.getTime()) break;

        await (shown > target ? prev : next).click();
        await expect(title).not.toHaveText(text);      // wait for the redraw
    }

    await expect(title).toHaveText('February 2025');   // fails clearly if the loop did not arrive
    await frame.getByRole('link', { name: '16', exact: true }).click();
    await expect(dateInput).toHaveValue('02/16/2025');
//await page.waitForTimeout(5000);


});


