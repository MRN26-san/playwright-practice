import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  await page.locator('#name').fill('Mugdha');
});

test.skip('alert: accept', async ({ page }) => {
  page.once('dialog', async dialog => {
    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toContain('Mugdha');
    await dialog.accept();
  });
  await page.locator('#alertbtn').click();
});

//Enable dialouge witndow handler 
test('confirm: accept', async ({ page }) => {
  page.once('dialog', async dialog => {
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toContain('Mugdha');
    await dialog.accept(); //close by using ok button
  });
  await page.locator('#confirmbtn').click();
});

test('confirm: dismiss', async ({ page }) => {
  page.once('dialog', dialog => dialog.dismiss());
  await page.locator('#confirmbtn').click();

  await page.waitForTimeout(5000);
});