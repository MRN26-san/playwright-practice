import{test, expect} from '@playwright/test';

test('Table', async ({page})=>{

    await page.goto('https://www.ag-grid.com/javascript-data-grid/row-selection-multi-row/', {
    waitUntil: 'domcontentloaded',
  });
    

    // Go inside the correct iframe 
    const iframe = page.locator('iframe[title="Enabling Row Selection"]');

    // Scroll to the iframe so that the grid loads
    await iframe.scrollIntoViewIfNeeded();
    const frame = iframe.contentFrame();

    // Wait for the grid header (this part worked in codegen)
    await expect(frame.getByRole('columnheader').first()).toBeVisible({ timeout: 15000 });

    // 1) Columns and rows count
    const columnCount = await frame.getByRole('columnheader').count();
    console.log('Total columns:', columnCount);

    // Rows (this includes the header row, so we subtract 1)
    const allRows = await frame.getByRole('row').count();
    console.log('Total rows (with header):', allRows);
    console.log('Data rows:', allRows - 1);


    //2) select checkbox
       // Find the row that has this name
    const row = frame.getByRole('row').filter({ hasText: 'Ian Thorpe' });

    // Tick the checkbox inside that row
    await row.getByRole('checkbox').check();

    // Check that it is selected
    await expect(row.getByRole('checkbox')).toBeChecked();

    //3) Select multiple checkboxes by using re-usable function
    // await selectProduct(rows,page,'Yashwanth');
    // await selectProduct(rows,page,'Iron');
 
    //4) print all the details using loop

    const rows = frame.getByRole('row').filter({ hasNot: frame.getByRole('columnheader') });
const rowCount = await rows.count();

for (let i = 0; i < rowCount; i++) {
    const row = rows.nth(i);
    const tds = row.locator('.ag-cell');          // define tds first
    const tdCount = await tds.count();            // count once

    let rowData = [];
    for (let j = 0; j < tdCount; j++) {
        rowData.push(await tds.nth(j).innerText());
    }
    console.log(`Row ${i + 1}:`, rowData.join(' | '));
}
    
    
    await page.waitForTimeout(5000);
});

async function selectProduct(rows, page, name)
    {
        const matchedRow = rows.filter({ hasText: name })
        //hasText : 'name'
        await matchedRow.locator('input[type="checkbox"]').check();
        
    }
   
