import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json"))); 

export default class OPTIMO_CreateAnAccountFlow {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators - Create my profile page
    createMyProfile = () => this.page.getByRole('button', { name: 'Create my profile ' });

    //Locators - Individual/ Organization user type selection page
    asAnIndividual = () => this.page.getByRole('radio', { name: 'As an individual' });
    asAnOrganization = () => this.page.getByRole('radio', { name: 'As an organisation' });
    continue = () => this.page.getByRole('button', { name: 'Continue' });

    //Locators - User details page -> Individual and Common to both individual and organational
    concessionTypeDropdown = () => this.page.getByText('Select type');
    concession = () => this.page.getByRole('option', { name: clientTestData.newAccountDetails.concession_1 });
    addressSearchField = () => this.page.getByRole('combobox', { name: 'Address look-up' });
    selectAddress = () => this.page.getByText(clientTestData.newAccountDetails.address_1);
    //use the same continue locator above in the user type selection page

    //Locators - User details page -> Unique to organizational
    orgNameField = () => this.page.getByRole('textbox', { name: 'Organisation name' });
    orgTypeDropdown = () => this.page.getByText('Select', { exact: true });
    selectOrgType = () => this.page.getByRole('option', { name: clientTestData.newAccountDetails.orgAccountDetails.orgType });
    abnField = () => this.page.getByRole('textbox', { name: 'ABN/ACN' });
     //Phone number field name is same as the place holder, if place holder changes the field name can change too
     //FUTURE CONSIDERATION: Get the phone number field name from the testdata json file to make it configurable
    phoneNumberField = () => this.page.getByRole('textbox', { name: '1234 5678' });
    emailAddress = () => this.page.locator('#email2');
    yourPosition = () => this.page.getByRole('textbox', { name: 'Your position' });

    //Success page
    successMsg = () => this.page.getByRole('heading', { name: 'Your bookings profile is now' });

    //Actions
    public async enterAddress() {
        console.log('[INFO] Entering address...');
        await this.addressSearchField().click();
        await this.addressSearchField().fill('syd')
        await this.page.waitForLoadState('networkidle');
        await this.selectAddress().click();
    }

    public async createIndividualAccount() {
        await console.log('[INFO] Creating an individual OPTIMO account...');
        await this.createMyProfile().click();
        await this.page.waitForLoadState('networkidle');

        await this.asAnIndividual().check();
        await this.continue().click();
        await this.page.waitForLoadState('networkidle');

        await this.concessionTypeDropdown().click();
        await this.concession().click();
        await this.enterAddress();
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(3000);
        await this.continue().click();
        await console.log('[INFO] Creating individual OPTIMO account...');
        await this.page.waitForLoadState('networkidle');   
    }

    public async createOrgAccount() {
        const orgEmailAddress = clientTestData.newAccountDetails.orgAccountDetails.email;
        console.log('[INFO] Creating a corporate OPTIMO account...');
        await this.createMyProfile().click();
        await this.page.waitForLoadState('networkidle');

        await this.asAnOrganization().check();
        await this.continue().click();
        await this.page.waitForLoadState('networkidle');

        await this.orgNameField().click();
        await this.orgNameField().fill(clientTestData.newAccountDetails.orgAccountDetails.orgName);
        await this.orgTypeDropdown().click();
        await this.selectOrgType().click();
        await this.abnField().click();
        await this.abnField().fill(clientTestData.newAccountDetails.orgAccountDetails.ABN);
        await this.phoneNumberField().click();
        await this.phoneNumberField().fill(clientTestData.newAccountDetails.orgAccountDetails.phoneNum);
        await this.emailAddress().click();
        await this.emailAddress().fill(orgEmailAddress);
        await this.enterAddress();
        await this.yourPosition().click();
        await this.yourPosition().fill(clientTestData.newAccountDetails.orgAccountDetails.yourPosition);
        await this.page.waitForTimeout(3000);
        await this.continue().click();
        await console.log('[INFO] Creating organization OPTIMO account...');
        await this.page.waitForLoadState('networkidle');
    }
    
}