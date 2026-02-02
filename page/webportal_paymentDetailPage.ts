import { Page } from "@playwright/test";

export default class PaymentDetails {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
     pageTitle = () => this.page.getByRole('heading', { name: 'Make a payment' });
     priceText = () => this.page.getByRole('heading', { name: '$' });
     pageHeader = () => this.page.getByRole('heading', { name: 'Payment details' });
     summaryText = () => this.page.getByText('Summary');
     subPaymentReference = () =>this.page.locator('#subPayments_1_subPaymentReference_displayField');
     subPaymentAmount = () =>this.page.locator('#subPayments_1_subPaymentAmount_displayField');
     totalText = () => this.page.getByRole('heading', { name: 'Total' });
     subPaymentsTotalAmount = () =>this.page.locator('#subPaymentsTotalAmount_displayField');

     accountPreferredName = () =>this.page.getByLabel('Account preferred name');
     accountPreferredNameInput = () =>this.page.locator('#creditCardAccountPreferredName');
     cardholderName = () =>this.page.getByLabel('Cardholder name');
     cardholderInput = () =>this.page.locator('#cardholderName');
     cardNumber = () =>this.page.getByLabel('Card number');
     cardNumberInput = () =>this.page.locator('#creditCardNumber');
     expiryMonth = () =>this.page.getByLabel('Expiry month');
     expiryMonthInput = () =>this.page.locator('#expiryDateMonth');
     expiryYear = () =>this.page.getByLabel('Expiry year');
     expiryYearInput = () =>this.page.locator('#expiryDateYear');
     cvnInput = () => this.page.getByRole('textbox', { name: 'CVN', exact: true });
     cancelButton = () =>this.page.locator('#cancelButton');
     makePaymentButton = () =>this.page.getByRole('button', { name: 'Make payment' });
     confirmDuplicatePaymentCheckbox = () => this.page.getByText('I confirm that I want to process this duplicate payment.',{ exact: true });

     //Payment Confirmation page locator
     continueButton = () =>this.page.getByRole('button', { name: 'Continue' });
    
     //Error locators
     cardholderNameRequiredError = () =>this.page.locator('.fieldError', { hasText: 'Cardholder name is required' });
     cardNumberRequiredError = () =>this.page.locator('.fieldError', { hasText: 'Card number is required' });
     expiryMonthRequiredError = () =>this.page.locator('.fieldError', { hasText: 'Expiry month is required' });
     expiryYearRequiredError = () =>this.page.locator('.fieldError', { hasText: 'Expiry year is required' });
     cvnRequiredError = () =>this.page.locator('.fieldError', { hasText: 'CVN is required' });
     expiryMonthFormatValidateError = () =>this.page.locator('.fieldError', { hasText: 'Please enter the month in the format MM' });
     expiryYearFormatValidateError = () =>this.page.locator('.fieldError', { hasText: 'Please enter the year in the format YY' });
     cvnInvalidError = () =>this.page.locator('.fieldError', { hasText: 'Invalid number.' });
     expiryDateInvalidError = () =>this.page.locator('.fieldError', { hasText: 'Invalid expiry date' });
     cardNumberInvalidError = () =>this.page.locator('.fieldError', { hasText: 'Invalid card number.' });


    public async fillCardDetailsAndSubmitPayment(cardDetails: any){

        const redirectUrlSubstring = 'quickweb.support.qvalent.com/OnlinePaymentServlet3?action';  

        try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:20000 }
                    )
                ]);
                console.log('[INFO] Successfully redirected to Card Payment details page');
            } 
        catch {
                throw new Error('Failed to redirect');
            }

        if(await this.accountPreferredName().isVisible()){
            await this.accountPreferredNameInput().fill('Test User');
        }
        if(await this.cardholderName().isVisible()){
            await this.cardholderInput().fill('Test card holder');
        }
        if(await this.cardNumber().isVisible()){
            await this.cardNumberInput().fill(cardDetails.cardNum);
        }
        if(await this.expiryMonth().isVisible()){
            await this.expiryMonthInput().fill(cardDetails.expDateMonth);
        }
        if(await this.expiryYear().isVisible()){
            await this.expiryYearInput().fill(cardDetails.expDateYear);
        }
        if(await this.cvnInput().isVisible()){
            await this.cvnInput().fill(cardDetails.cvn);
        }

        await this.makePaymentButton().click();

        await this.page.waitForTimeout(8000);

        if(await this.page.getByText('I confirm that I want to process this duplicate payment.').isVisible()){

            if(await this.cvnInput().isVisible()){
                await this.cvnInput().fill(cardDetails.cvn);
                await this.page.waitForTimeout(2000);
                await this.confirmDuplicatePaymentCheckbox().click();
                await this.page.waitForTimeout(2000);
                await this.makePaymentButton().click();
            }else{
                throw new Error('Failed to process duplicate payment');
            }
              
        }else{
            console.log('[INFO] Successfully redirected to payment confirmation page');
        }
        
    }


    public async continueFromPaymentConfirmationPage(){
        const redirectUrlSubstring = 'quickweb.support.qvalent.com/OnlinePaymentServlet3?action=Receipt&communityCode';  

        try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:20000 }
                    )
                ]);
                console.log('[INFO] Successfully redirected to Payment Confirmation page');
            } 
        catch {
                throw new Error('Failed to redirect');
            }

        await this.continueButton().click();
        await this.page.waitForLoadState('networkidle');

    }



     






    


}    