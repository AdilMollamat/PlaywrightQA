import { expect, test, Locator } from '@playwright/test';


test('Hotwire Dropdown Validation', async({ page }) => {
    await page.goto('https://www.hotwire.com/');
    await expect(page.locator(".hw-logo")).toBeVisible();
    await page.getByText('Bundles', {exact: true}).dblclick();
    await expect(page.locator('[data-bdd="farefinder-option-bundles"]') ).toHaveClass(/active/);

    await page.locator('label', { hasText: 'Fly from' }).locator('..').locator('input').fill('Los Angeles');
    await expect(page.locator('label', { hasText: 'Fly from' }).locator('..').locator('div').first()).toHaveClass(/not-empty/);
    await page.waitForTimeout(2000);
    const searchResults = page.locator('.dropdown-menu');
    const allResults: Locator[] = await searchResults.getByRole('listitem').all();
    for(const elm of allResults) {
        console.log(await elm.textContent());
    }
});

test('Hotwire Dropdown Date Pickup', async({ page }) => {
    await page.goto('https://www.hotwire.com/');
    await expect(page.locator(".hw-logo")).toBeVisible();
    await page.getByText('Bundles', {exact: true}).dblclick();
    await expect(page.locator('[data-bdd="farefinder-option-bundles"]') ).toHaveClass(/active/);

    await page.locator('label', { hasText: 'Fly from' }).locator('..').locator('input').fill('Los Angeles');
    await expect(page.locator('label', { hasText: 'Fly from' }).locator('..').locator('div').first()).toHaveClass(/not-empty/);
    await page.waitForTimeout(1000);
    const searchResults = page.locator('.dropdown-menu');
    const allResults: Locator[] = await searchResults.getByRole('listitem').all();
    for(const elm of allResults) {
        console.log(await elm.textContent());
    }
    await page.keyboard.press('Enter');


    await page.locator('label', { hasText: 'Fly to' }).locator('..').locator('input').fill('Seattle');
    await expect(page.locator('label', { hasText: 'Fly to' }).locator('..').locator('div').first()).toHaveClass(/not-empty/);
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter');

    await page.locator('.form-combined__input1').click();
    let txt;

    const count = 0;
    while (count < 50) {
        txt = await page.locator('.month.multi.simple h4').first().textContent();
        if (txt?.includes("December") && txt?.includes('2026') ) {
            break;
        }
        await page.getByRole('button', {name: 'Next month'}).click();
    }
    await page.locator('.month.multi.simple').first().locator('td').filter({hasText: '23'}).click();
    await page.locator('.month.multi.simple').first().locator('td').filter({hasText: '27'}).click();

    await page.getByRole('button', {name: 'Find a deal'}).click();
    await page.waitForTimeout(5000);
});