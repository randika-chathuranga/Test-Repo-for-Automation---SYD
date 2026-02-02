import { expect, Page } from "@playwright/test"
import ENV from "../utilities/env"
import { error } from "console";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

export default class howCanWeConnect {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    email = () => this.page.getByRole('textbox', { name: 'E-mail' });
    optOutForSMSoption = () => this.page.getByRole('radio', { name: 'No' });
    optInForSMSoption = () => this.page.getByRole('radio', { name: 'Yes' });
    mobileNumber = () => this.page.getByRole('textbox', { name: 'Mobile number' });
    ppnCheckbox = () => this.page.getByRole('checkbox', { name: 'I have read and accept the' });
    continue = () => this.page.getByRole('button', { name: 'Continue' });

    bookingRequestSuccessMsg = () => this.page.getByRole('heading', { name: 'We\'ve received your booking' });

    //Actions
    async clickEmailField () {
        await this.email().click();
    }

    async enterEmail (email: string) {
        await this.email().fill(email);
    }
    async optInForSMS () {
        await this.optInForSMSoption().check();
    }

     async optOutForSMS () {
        await this.optOutForSMSoption().check();
    }

    async clickMobileNum () {
        await this.mobileNumber().click();
    }

    async enterMobileNum (mobileNum: string) {
        await this.mobileNumber().fill(mobileNum);
    }

    async checkPPN () {
        await this.ppnCheckbox().check();
    }

    async clickContinue () {
        await this.continue().click()
        await this.page.waitForLoadState('networkidle');
        await console.log('[INFO] Continuing from the How can we connect page.')
    }
}