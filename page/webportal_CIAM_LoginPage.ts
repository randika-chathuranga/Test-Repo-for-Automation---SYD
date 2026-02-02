import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
import { MailSlurp } from "mailslurp-client";
import { MatchOptionFieldEnum, MatchOptionShouldEnum } from "mailslurp-client";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));
const mailslurp = new MailSlurp({apiKey: ENV.MAILSLURP_API_KEY!});


export default class CIAM_LoginPage {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    email = () => this.page.getByRole('textbox', { name: 'Email' });
    password = () => this.page.getByRole('textbox', { name: 'Password' });
    logInBtn = () => this.page.getByRole('button', { name: 'Log in' });
    createAnAccountBtn = () => this.page.getByRole('link', { name: 'Create an account' });
    //login 2 step auth options page
    emailOption = () => this.page.locator('#email_option');
    sendCodeBtn = () => this.page.getByRole('button', { name: 'Continue' });
    enterVerificationCodeField = () => this.page.getByRole('textbox', { name: 'Enter your verification code' });
    submitCode = () => this.page.getByRole('button', { name: 'Submit code' });


    //Actions
    public async clickCreateAccount() {
        await this.createAnAccountBtn().click();
        await console.log('[INFO] Navigating to create email address validation page...');
        await this.page.waitForLoadState('networkidle');
    }
    // use when logging into an existing ciam account
    public async validateExistingEmail(inboxID: string) {
        console.log('[INFO] Validating email address...');
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(5000);
        console.log('[INFO] waiting for OTP...')
        //const email = await mailslurp.waitForLatestEmail(inboxID, 30000)

        const emailMatch = await mailslurp.waitForMatchingEmails(
            {
                matches: [
                    {
                        field: MatchOptionFieldEnum.SUBJECT,
                        should: MatchOptionShouldEnum.CONTAIN,
                        value: "City of Sydney security code"
                    }
                ]
            },
            1,
            inboxID,
            30000,
            true
        );
        
        const emailId = emailMatch[0].id;
        const email = await mailslurp.getEmail(emailId);

        const otpMatch = email.body?.match(/\b\d{6}\b/);
        const otp = otpMatch ? otpMatch[0] : null;
        console.log('[INFO] OTP: ' + otp);
        if (otp != null) {
            await this.enterVerificationCodeField().click();
            await this.enterVerificationCodeField().fill(otp);
            await this.submitCode().click();
            await this.page.waitForLoadState('networkidle');
            console.log('[INFO] Email address verified.');
        } else {
            throw new Error('Error fetcing OTP. Terminating test.');
        }

    }

    public async loginToCIAM(inboxID: string, emailAddress: string, password: string) {
        console.log('[INFO] Logging into: ' + emailAddress);

        await this.email().click();
        await this.email().fill(emailAddress);
        await this.password().click();
        await this.password().fill(password);
        //await this.page.waitForTimeout(3000);
        
        await this.tryLogin();
        await this.page.waitForLoadState('networkidle');

        await this.emailOption().click();
        await this.sendCodeBtn().click();
        await this.page.waitForLoadState('networkidle');
        await this.validateExistingEmail(inboxID);
    }

    public async tryLogin() {
        const maxRetries = 6;
        const antiBotText = 'our anti-bot';
        const redirectUrlSubstring = 'CombinedSigninAndSignup/confirmed?';
        const delayMS = 3000;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            console.log('[INFO] Login attempt ' + attempt);
            try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:8000 }
                    ),
                    this.logInBtn().click()
                ]);
                console.log('[INFO] Successfully redirected');
                return;
                //await this.page.waitForLoadState('networkidle');
                //await this.page.waitForURL(
                //    url => url.toString().includes(redirectUrlSubstring),{ timeout:5000 }
                //);
                //console.log('[INFO] Successfully redirected');
                //return;
            } catch {
                //
            }
            const isAntibotVisible = await this.page.getByText(antiBotText, {exact: false})
                .isVisible()
                .catch(() => false);
            if (isAntibotVisible) {
                console.log('[WARN] Anti-bot detected. Retrying login...');
            } else {
                console.log('[WARN] Redirection not detected. Retrying login...');
            }
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(delayMS);
        }
        throw console.error('[ERROR] Login failed after ' + maxRetries + ' attempts.');
    }



}