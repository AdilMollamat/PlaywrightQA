import { Page, Locator, expect} from '@playwright/test';
import { URLS } from '../configdata/urls';

export class PlaywrightTestPage {

    readonly page: Page;
    readonly configurationLink: Locator;
    readonly playwrightTestLink: Locator;

    constructor (page: Page) {
        this.page = page;
        this.configurationLink = page.getByTitle(/Configuration/);
        this.playwrightTestLink = page.getByTitle('Playwright Test');
    }

    async navigateToPlaywrightTestPage () {
        await this.page.goto(URLS.PlaywrightTestPageUrl || '');
    }

    async verifyAllLinksandPrintTxts () {
        const allLinks = this.page.getByRole('link');
        console.log(await allLinks.count());
        for (let i = 0; i < await allLinks.count(); i++) {
            console.log('*****' + await allLinks.nth(i).textContent());
        }
        
        const allInnerTxts: string[] = await this.page.getByRole('link').allInnerTexts();
        for(const txt of allInnerTxts) {
            console.log('$$$$$' + txt);
        }
    }

}