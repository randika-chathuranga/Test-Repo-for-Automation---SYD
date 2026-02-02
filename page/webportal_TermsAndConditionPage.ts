import { Page } from "@playwright/test";

export default class TermsAndConditionsPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    //locators
    TermsAndConditionAcceptCheckbox = (label: string) => this.page.getByRole('checkbox', { name: label, exact: true });
    submitAndPayButton = () => this.page.getByRole('button', { name: 'Submit and pay' });


    public async acceptTermsAndConditions(){
        const redirectUrlSubstring = 'EventBooking#/terms';  

        try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:20000 }
                    )
                ]);
                console.log('[INFO] Successfully redirected to Terms and Conditions page');
            } 
        catch {
                throw new Error('Failed to redirect');
            }

        await this.page.waitForLoadState('networkidle');
        await this.TermsAndConditionAcceptCheckbox('I agree to these terms and conditions').check();
        
        await this.submitAndPayButton().click();
    }

}