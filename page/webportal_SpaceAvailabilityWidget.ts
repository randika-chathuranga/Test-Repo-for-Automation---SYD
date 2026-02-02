import { expect, Page } from "@playwright/test"
import ENV from "../utilities/env"
import { error } from "console";
//const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

export default class SpaceAvailabilityWidget {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    nextMonthButton = () => this.page.getByRole('button', { name: 'next month' });
    increaseDuration = () => this.page.getByRole('button', { name: 'Plus' });
    makeAnEnquiryButton = () => this.page.getByRole('button', { name: 'Make an enquiry' });
    groupSizeField = () => this.page.getByRole('spinbutton', { name: 'Attendee number' });
    addToCartBtn = () => this.page.getByRole('button', { name: 'Add to cart', exact: false });
    bookBtn = () => this.page.getByRole('button', { name: 'Book' });

    //Actions
    public async selectDateAndTime() {
        await this.page.waitForLoadState('networkidle');
        await this.nextMonthButton().click();
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
        //calendar date button class -> mat-calendar-body-cell
        const availableDatesForTheMonth = this.page.locator('.mat-calendar-body-cell:not([aria-disabled="true"])');
        const count = await availableDatesForTheMonth.count();
        if (count === 0) {
            throw new Error('No available dates found.')
        } else {
            //select date
            await availableDatesForTheMonth.first().click();
            console.log('[INFO] Date selected.');
            //select time
            const availableTimeSlots = this.page.locator('.opt-available-times');
            await availableTimeSlots.first().click();
            console.log('[INFO] Timeslot selected.');
        }
    }

    public async selectDateFromCurrentMonth() {
        await this.page.waitForLoadState('networkidle');
        //calendar date button class -> mat-calendar-body-cell
        const availableDatesForTheMonth = this.page.locator('.mat-calendar-body-cell:not([aria-disabled="true"])');
        const count = await availableDatesForTheMonth.count();
        if (count === 0) {
            throw new Error('No available dates found.');
        } else {
           /*For debugging purposes
           for (let i = 0; i<count; i++) {
                const date = availableDatesForTheMonth.nth(i);
                const ariaLabel = await date.getAttribute('aria-label');
                console.log(ariaLabel)
            } */

            //select date
            await availableDatesForTheMonth.first().click();
            console.log('[INFO] Date selected. - ' + availableDatesForTheMonth.first());
            //select time
            const availableTimeSlots = this.page.locator('.opt-available-times');
            await availableTimeSlots.first().click();
            console.log('[INFO] Timeslot selected. - ' + availableTimeSlots.first());
        }
    }

    public async fillGroupSize(groupSize: number) {
        await this.groupSizeField().click();
        await this.groupSizeField().fill(groupSize.toString());
    }

    public async makeEnquiry() {
        this.page.waitForLoadState('networkidle');
        await this.makeAnEnquiryButton().click();
    }

    public async addToCart() {
        await this.addToCartBtn().click();
        await this.page.waitForLoadState('networkidle');
        console.log('[INFO] Items added to cart'); 
        //To be done: improve to handle any possible errors when adding to cart
    }

    public async book() {
        await this.bookBtn().click();
        console.log('[INFO] Navigating to the Booking Summary page...');
        await this.page.waitForLoadState('networkidle'); 
    }

}