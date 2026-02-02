import { Page } from "@playwright/test";

export default class AppointmentDetailsPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators In person appointment booking flow
    enquiryTextbox = () => this.page.locator('input[id="13"]');
    continueBtn = () => this.page.getByRole('button', { name: 'Continue' });

    // Locators Planning advice phone call appointment
    applicationTypeTextbox = () => this.page.getByRole('textbox', { name: 'Type of Application' });
    suburbDropdown = () => this.page.locator('.mat-mdc-select-arrow-wrapper');
    suburbOption = (option: string) => this.page.getByRole('option', { name: option });
    lotAndDpSpNumberTextbox = () => this.page.getByRole('textbox', { name: 'Do you know the Lot and DP/SP' });
    developmentAddressTextbox = () => this.page.getByRole('textbox', { name: 'Please describe the advice' });
    AdviceDescriptionTextbox = () => this.page.getByRole('textbox', { name: 'Description of advice required' });
    suburbMandatoryFieldError = () => this.page.locator('opt-single-choice-question').getByText('Mandatory field');
    developmentAddressMandatoryFieldError = () => this.page.getByText('Mandatory field').nth(1);
    AdviceDescriptionMandatoryFieldError = () => this.page.getByText('Mandatory field').nth(2);
    CommonMandatoryError = () => this.page.getByText('Please complete all mandatory');

    // Actions In person appointment booking flow
    async fillEnquiry(text: string) {
        await this.enquiryTextbox().fill(text);
        console.log(`[INFO] Entered enquiry text: ${text}`);
    }

    async clickContinue() {
        await this.continueBtn().click();
        console.log("[INFO] Clicked Continue on Details page");
    }

    // Actions Planning advice phone call appointment
    async fillApplicationType(text: string) {
        await this.applicationTypeTextbox().fill(text);
        console.log(`[INFO] Entered Application Type: ${text}`);
    }

    async selectSuburb(option: string) {
        await this.suburbDropdown().click();
        await this.suburbOption(option).click();
        console.log(`[INFO] Selected suburb: ${option}`);
    }

    async fillLotAndDpSpNumber(text: string) {
        await this.lotAndDpSpNumberTextbox().fill(text);
        console.log(`[INFO] Entered lot And DpSp Number: ${text}`);
    }

    async fillDevelopmentAddress(text: string) {
        await this.developmentAddressTextbox().fill(text);
        console.log(`[INFO] Entered Development Address: ${text}`);
    }

    async FillAdviceDescription(text: string) {
        await this.AdviceDescriptionTextbox().fill(text);
        console.log(`[INFO] Entered Advice Description: ${text}`);
    }
}
