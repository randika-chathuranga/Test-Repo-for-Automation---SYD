import { Page } from "@playwright/test";
import ENV from "../utilities/env";

export default class AppointmentHomePage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Navigate to home page
    public async goto_appointmentHome() {
        const url = ENV.BASE_URL + "/AppointmentBooking#/home";
        console.log("[INFO] Opening " + url);
        await this.page.goto(url);
        await this.page.waitForLoadState('networkidle');
    }

    // Locators
    appointmentTypeDropdown = () => this.page.getByText('Select type');
    appointmentTypeOption = (option: string) => this.page.getByRole('option', { name: option });

    locationDropdown = () => this.page.getByText('Glebe Neighbourhood Service');
    locationOption = (option: string) => this.page.getByRole('option', { name: option });

    openCalendar = () => this.page.locator('.mat-calendar-content').first();
    dateButton = (option: string) => this.page.getByRole('button', { name: option});

    timeSlotButton = () => this.page.getByRole('button', { name: ':00' });
    bookNowBtn = () => this.page.getByRole('button', { name: 'Book Now' });

    // Actions
    async selectAppointmentType(option: string) {
        await this.appointmentTypeDropdown().click();
        await this.appointmentTypeOption(option).click();
        console.log(`[INFO] Selected appointment type: ${option}`);
    }

    async selectLocation(option: string) {
        await this.locationDropdown().click();
        await this.locationOption(option).click();
        console.log(`[INFO] Selected location: ${option}`);
    }

    async clickBookNow() {
        await this.bookNowBtn().click();
        console.log("[INFO] Clicked Book Now");
    }
}
