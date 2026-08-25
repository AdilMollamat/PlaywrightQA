import { expect, test } from '@playwright/test';


test('Flight Search Test', async({ page }) =>{
    await page.goto('https://www.way.com/');
    await expect(page.getByAltText('way logo').first()).toHaveAttribute('Width');
    await expect(page.locator(`a[aria-label='go to home']`).first()).toBeVisible();
    await page.locator('#searchPageId').pressSequentially('Dallas');
    await expect(page.getByText('Suggested Parking').first() ).toBeVisible();
    const allResults: string[] = await page.locator(`ul[id='googleResult'] li p`).allTextContents();
 //   const allResults: string[] = await page.locator(`ul[id='googleResult'] li p`).allTextContents();
    for(const result of allResults) {
        console.log(result);
    }

    await page.locator(`ul[id='googleResultAirport'] li`).first().click();

    await expect(page.locator('.picker-top-row')).toBeVisible();

    let count: number = 100;
    while (count > 0) {
        const monthTxt = await page.locator('.picker-month').first().textContent();
        console.log(monthTxt);
        await page.locator(`//p[text()='>']`).click();
        if (monthTxt?.includes('2027') && monthTxt?.includes('January')) {
            break;
        }
        count--;
    }
    await page.locator(`[dateclicked][title]`).filter({hasText: '23'}).click();
    await page.locator('label', { hasText: 'Checkout' }).first().click();
    await page.locator(`[dateclicked][title]`).filter({hasText: '26'}).click();
    await page.getByRole('listitem').filter({hasText: '11:30 PM'}).click();
    await page.getByRole('button', {name: 'Search'}).click();
    await page.waitForTimeout(5000);
    const allParkings: string[] = await page.locator('.mbgallery a').allTextContents();
    console.log(allParkings.length);
    for(const parking of allParkings) {
        console.log("^^^^^^^^" + parking);
    }
})