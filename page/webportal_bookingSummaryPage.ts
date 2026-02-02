import { expect, Page } from "@playwright/test"
// import ENV from "../utilities/env"
// const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

export default class BookingSummaryDetails {
    page: Page
    constructor(page: Page){
        this.page = page;
    }

    //locators
    addAttendeeDetailsButton = () => this.page.getByRole('button', { name: 'Add attendee details' });
    bookNowButton = () => this.page.getByRole('button', { name: 'Book now' });
    addAnotherSessionButton = () => this.page.getByRole('button', { name: 'Add another session'});
    addExtrasButton = () => this.page.getByRole('button', { name: 'Add extras'});
    editButton = () => this.page.getByRole('button', { name: 'Edit'});

    public async clickAddAttendeeDetailsButton(){
        await this.addAttendeeDetailsButton().click();
    }

    public async addExtrasForEventBooking(){
        await this.addExtrasButton().click();
    }

    public async addAnotherSessionForEventBooking(){
        await this.addAnotherSessionButton().click();
    }

    public async editEventBooking(){
        await this.editButton().click();
    }

    public async clickBookNowButton(){
        console.log('[INFO] Continuing from the booking summary page...');
        await this.bookNowButton().click();
        await this.page.waitForLoadState('networkidle');
    }

}