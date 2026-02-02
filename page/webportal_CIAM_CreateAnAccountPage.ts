import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
import { MailSlurp } from "mailslurp-client";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));
const mailslurp = new MailSlurp({apiKey: ENV.MAILSLURP_API_KEY!});

export default class CIAM_CreateAnAccountPage {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    email = () => this.page.getByRole('textbox', { name: 'Email' });
    sendCode = () => this.page.getByRole('button', { name: 'Send code' });
    enterVerificationCodeField = () => this.page.getByRole('textbox', { name: 'Enter your verification code' });
    continue = () => this.page.getByRole('button', { name: 'Next' });
    firstName = () => this.page.getByRole('textbox', { name: 'First name' });
    lastName = () => this.page.getByRole('textbox', { name: 'Last name' });
    mobileNum = () => this.page.getByRole('textbox', { name: 'Mobile number' });
    password = () => this.page.getByRole('textbox', { name: 'Enter a password' });
    confirmPassword = () => this.page.getByRole('textbox', { name: 'Confirm password' });
    yesOption = () => this.page.locator('#true_option');
    termsAndConditions = () => this.page.getByLabel('2018-09-15_option');
    registerBtn = () => this.page.getByRole('button', { name: 'Create' });

    //Locators - 2 factor auth page
    laterOption = () => this.page.locator('#later_option');
    continueFrom2FactorAuthSetUpPage = () => this.page.getByRole('button', { name: 'Continue' });

    //Actions
    // use when creating a new CIAM account
    public async validateEmail() {
        console.log('[INFO] Verifying email address...');
        const inbox = await mailslurp.createInbox();
        const emailAddress = inbox.emailAddress;
        console.log('[INFO] Email address: ' + emailAddress);

        await this.email().click();
        await this.email().fill(emailAddress);
        await this.sendCode().click();
        await this.page.waitForLoadState('networkidle');

        const email = await mailslurp.waitForLatestEmail(inbox.id, 30000);
        const otpMatch = email.body?.match(/\b\d{6}\b/);
        const otp = otpMatch ? otpMatch[0] : null;
        console.log('[INFO] OTP: ' + otp);

        if (otp != null) {
            await this.enterVerificationCodeField().click();
            await this.enterVerificationCodeField().fill(otp);
            await this.continue().click();
            await this.page.waitForLoadState('networkidle');
            console.log('[INFO] Email address verified.');
        } else {
            throw new Error('Error fetcing OTP. Terminating test.');
        }
        return inbox;
    }

    public async checkCIAM_TermsAndConditionsCheckbox() {
        await this.yesOption().press('Tab');
        await this.page.keyboard.press('Space');

    }

    public async createCiamAccount() {
        console.log('[INFO] Creating CIAM account...');
        await this.firstName().click();
        await this.firstName().fill(clientTestData.newAccountDetails.firstName);
        await this.lastName().click();
        await this.lastName().fill(clientTestData.newAccountDetails.lastName);
        await this.mobileNum().click();
        await this.mobileNum().fill(clientTestData.newAccountDetails.mobileNum);
        await this.password().click();
        await this.password().fill(clientTestData.newAccountDetails.password);
        await this.confirmPassword().click();
        await this.confirmPassword().fill(clientTestData.newAccountDetails.password);
        await this.yesOption().click();
        await this.checkCIAM_TermsAndConditionsCheckbox();
        //await this.termsAndConditions().check();
        await this.registerBtn().click();
        await this.page.waitForLoadState('networkidle');
    }

    public async skip2FactorAuthSetUp () {
        console.log('[INFO] Skipping CIAM 2 factor auth set up');
        await this.laterOption().click();
        await this.continueFrom2FactorAuthSetUpPage().click();
        await this.page.waitForLoadState('networkidle');
    }
}