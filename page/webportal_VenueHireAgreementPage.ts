import { Page } from "@playwright/test";
import ENV from "../utilities/env";
const data = require("../clientTestData/" + ENV.ENV + ".json");
export default class VenueHireAgreementPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators

    // Top buttons / title
    backButton = () => this.page.locator('a').filter({ hasText: 'Back' });
    pageTitle = () => this.page.getByRole('heading', { name: 'Venue hire agreement' });
    termsText = () => this.page.getByRole('heading', { name: 'Please read all terms and' });

    // Div Box 1 - Booking
    bookingTitle = () => this.page.getByRole('heading', { name: 'Booking', exact: true });
    dateOfAgreementText = () => this.page.getByRole('heading', { name: 'Date of agreement' });
    eventNameText = () => this.page.getByRole('heading', { name: 'Event name' });
    eventNameEditBtn = () => this.page.locator('app-summary-list').filter({ hasText: 'Event nameEdit' });
    feeTypeText = () => this.page.getByRole('heading', { name: 'Fee type' });
    feeTypeEditBtn = () => this.page.locator('app-summary-list').filter({ hasText: 'Fee type Standard Edit' });

    // Div Box 2 - Supplied documents
    suppliedDocumentsTitle = () => this.page.getByRole('heading', { name: 'Supplied documents' });

    // Div Box 3 - Client Details
    clientTitle = () => this.page.getByText(data.ClientDetails.clientTitle);
    ABN = () => this.page.getByText(data.ClientDetails.ABN);
    Address1 = () => this.page.getByText(data.ClientDetails.Address1);
    Address2 = () => this.page.getByText(data.ClientDetails.Address2);
    Address3 = () => this.page.getByText(data.ClientDetails.Address3);
    Phone = () => this.page.getByText(data.ClientDetails.Phone);
    Email = () => this.page.getByText(data.ClientDetails.Email);

    // Div Box 4 - Hirer
    hirerTitle = () => this.page.getByRole('heading', { name: 'Hirer' });

    // Agreed terms
    agreedTermsTitle = () => this.page.getByRole('heading', { name: 'Agreed terms' });

    // Total cost and signature
    totalCostText = () => this.page.getByRole('heading', { name: 'Total cost:' });
    signatureTitle = () => this.page.getByText('Signature', { exact: true });
    clickToSignBtn = () => this.page.getByRole('button', { name: 'Click here to sign Add' });
    SignPopup = () => this.page.locator('canvas');
    Submit = () => this.page.getByRole('button', { name: 'Submit' });

    // Checkbox for agreement
    termsCheckboxText = () => this.page.getByText('I agree to the terms and conditions of this agreement');
    termsCheckbox = () => this.page.getByRole('checkbox', { name: 'I agree to the terms and' });

    // Submit
    submitAndPayBtn = () => this.page.getByRole('button', { name: 'Submit and pay' });
    
}


