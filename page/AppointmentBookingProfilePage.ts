import { Page } from "@playwright/test";
import { error } from "console";

export default class BookingProfilePage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators
    givenName = () => this.page.locator('#givenName1');
    familyName = () => this.page.locator('#familyName1');
    mobileNumber = () => this.page.locator('#mobileNumber');
    email = () => this.page.locator('#email1');
    confirmEmail = () => this.page.locator('#confirmEmail');
    privacyCheckbox = () => this.page.locator('#accepting-privacy-notice');
    continueBtn = () => this.page.getByRole('button', { name: 'Continue' });
    errorWarning = () => this.page.locator('.uil.uil-exclamation-triangle');

    // Actions
    async fillProfileDetails(first: string, last: string, mobile: string, email: string) {
        await this.givenName().fill(first);
        await this.familyName().fill(last);
        await this.mobileNumber().fill(mobile);
        await this.email().fill(email);
        await this.confirmEmail().fill(email);

        console.log(`[INFO] Filled guest information (Name, Mobile, Email): ${first} ${last}, ${mobile}, ${email}`);
    }

    async acceptPrivacy() {
        await this.privacyCheckbox().check();
        console.log("[INFO] Accepted privacy notice");
    }

    async clickContinue() {
        await this.continueBtn().click();
        console.log("[INFO] Continuing from the profile details page.");
        //await this.page.pause();// just to test
        await this.page.waitForLoadState('networkidle');
        if (await this.errorWarning().isVisible()) {
            throw error('[ERROR] Unexpected error detected.');
        }
    }
}
