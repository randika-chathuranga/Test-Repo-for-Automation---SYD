import { expect, Page } from "@playwright/test"
import ENV from "../utilities/env"
import { error } from "console";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

export default class SpaceEnquiryDetails {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    givenName = () => this.page.getByRole('textbox', { name: 'Given name' });
    familyName = () => this.page.getByRole('textbox', { name: 'Family name' });
    mobileNum = () => this.page.getByRole('textbox', { name: 'Mobile number (optional)' });
    emailAddress = () => this.page.getByRole('textbox', { name: 'Email address', exact: true });
    confirmEmailAddress = () => this.page.getByRole('textbox', { name: 'Confirm email address' });
    enquiryTextBox = () => this.page.getByRole('textbox', { name: 'Add requirements or questions' });
    ppnCheckbox = () => this.page.getByRole('checkbox', { name: 'I have read and accept the' });
    submitButon = () => this.page.getByRole('button', {name: 'Submit'});
    errorWarning = () => this.page.locator('.uil.uil-exclamation-triangle');
    continueButton = () => this.page.getByRole('button', {name: 'Continue'});

    //Actions
    public async enterGuestDetails() {
        console.log('[INFO] Entering guest details...');
        await this.page.waitForLoadState('networkidle');
        await this.givenName().fill(clientTestData.guestDetails.givenName);
        await this.familyName().fill(clientTestData.guestDetails.familyName);
        await this.mobileNum().fill(clientTestData.guestDetails.mobileNum);
        await this.emailAddress().fill(clientTestData.guestDetails.emailAddress);
        await this.confirmEmailAddress().fill(clientTestData.guestDetails.emailAddress);
    }

    public async enterEnquiryText() {
        await this.enquiryTextBox().fill(clientTestData.spaceEnquiryText);
    }

    public async checkPPN() {
        await this.ppnCheckbox().check();
    }

    public async clickContinueButton(){
        console.log('[INFO] Continuing from the guest details page...');
        await this.continueButton().click();
        await this.page.waitForLoadState('networkidle');
    }

    public async submitEnquiry() {
        await this.submitButon().click();
        await console.log('[INFO] Submitting enquiry booking...')
        await this.page.waitForLoadState('networkidle');
        if (await this.errorWarning().isVisible()) {
            throw error('[ERROR] Unexpected Error detected.');
        }
    }
}