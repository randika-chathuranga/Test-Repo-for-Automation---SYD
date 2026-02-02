import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
//const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));

export default class eventSearchWidget {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //open the event search widget page
    public async goto_eventSearchWidget() {
        const eventSearchWidgetURL = ENV.BASE_URL+"/EventBooking#/event-search"
        console.log("[INFO] Opening "+ eventSearchWidgetURL)
        await this.page.goto(eventSearchWidgetURL);
    }

    //Locators
    categoryDropdown = () => this.page.getByText('Select an option');
    category = (eventCategory: string) => this.page.getByRole('option', { name: eventCategory });
    viewResultsBtn = () => this.page.getByRole('button', { name: ' View results' });
    suburbField = () => this.page.getByRole('combobox', { name: 'Search suburb or urban place' });
    Suburb = (suburb: string) => this.page.getByRole('option', { name: suburb });

    //Actions
    public async selectEventCategory(eventCategory: string) {
        await this.page.waitForLoadState('networkidle');
        await this.categoryDropdown().click();
        await this.category(eventCategory).click();
        console.log('[INFO] Selected event category ' + eventCategory);
    }

    public async selectSuburb(suburb: string) {
        await this.suburbField().click();
        await this.Suburb(suburb).click();
        console.log('[INFO] Selected suburb ' + suburb);
    }

    public async viewResults() {
        await this.viewResultsBtn().click();
        console.log("[INFO] Searching for results...");
    }

}
