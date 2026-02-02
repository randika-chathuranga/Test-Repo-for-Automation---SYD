import { Page } from "@playwright/test";
import ENV from "../utilities/env";

export default class PaymentOptions {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    pageTitle = () => this.page.getByRole('heading', { name: 'Make a payment' });
    backButton = () => this.page.locator('a').filter({ hasText: 'Back' });
    pageHeading = () => this.page.getByRole('heading', { name: 'Payment Method' });

    //div box
    paymentSummaryText = () => this.page.getByRole('heading', { name: 'Payment summary' });
    referenceText = () => this.page.getByRole('heading', { name: 'REFERENCE:' });
    totalText = () => this.page.getByRole('heading', { name: 'Total' });
    priceText = () => this.page.getByRole('heading', { name: '$' });

    //div option
    invoiceRequestOption = () => this.page.getByRole('radio', { name: 'Request an invoice' });
    invoiceRequestText = () => this.page.getByText('Request an invoice');
    payOnlineOption = () => this.page.getByRole('radio', { name: 'Pay online now' });
    payOnlineText = () => this.page.getByText('Pay online now');

    continueButton = () => this.page.getByRole('button', { name: 'Continue' });


    public async continueFromPaymentMethodPage(){

        const redirectUrlSubstring = 'EventBooking#/payment/payment-method?';  

        try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:20000 }
                    )
                ]);
                console.log('[INFO] Successfully redirected to Payment method select page');
            } 
        catch {
                throw new Error('Failed to redirect');
            }

        await this.continueButton().click();
    }

}    