import { Page, expect } from "@playwright/test";

export default class BookingConfirmPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators
    successMessage = () => this.page.getByText("Success");
    
    // Assertion
    async verifySuccess() {
        await expect(this.successMessage()).toBeVisible();
        console.log("[INFO] Appointment successfully booked!");
        await this.page.waitForLoadState('networkidle');
    }
}
