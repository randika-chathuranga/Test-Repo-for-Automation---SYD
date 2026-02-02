import { expect, Page } from "@playwright/test"
import ENV from "../utilities/env"

export default class bookingSubmissionSuccess {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    successHeading = () => this.page.locator('.heading-L.ng-star-inserted');
    bookingRef =() => this.page.getByRole('heading', { name: /REFERENCE #/ });

    //Actions
    public async getBookingID(): Promise<string> {
        const bookingRef = this.bookingRef();
        await expect(bookingRef).toBeVisible();

        const bookingRefText = await bookingRef.textContent(); 
    
        const bookingId = bookingRefText?.replace('REFERENCE #', '').trim();
        return bookingId!;
    }
        //await expect(page.locator('.heading-L.ng-star-inserted')).toHaveText('Success');


}