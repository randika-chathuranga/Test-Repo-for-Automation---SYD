import { expect, Page } from "@playwright/test"
import ENV from "../utilities/env"
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

export default class spaceSearcList {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    public async goto_spaceList() {
        const spaceListPageURL = ENV.BASE_URL+"/SpaceBooking#/space-results"
        console.log("[INFO] Opening "+spaceListPageURL)
        await this.page.goto(spaceListPageURL)
    }

    //Locators
    facilityName = (facility: string) => this.page.getByRole('heading', { name: facility })
    //showAllSuburbs = () => this.page.getByRole('button', { name: 'Show all (24) ' })
    suburb = (suburb: string) => this.page.getByRole('checkbox', { name: suburb })
    facilityNextPageBtn = () => this.page.getByRole('button', { name: 'next page' })
    loader = () => this.page.locator('mat-spinner');


    //Actions
    public async clickSuburbShowAllButton() {
        //navigate through specific divs 
        //div -> h2 -> button within h2
        const suburbShowAllButton = this.page.locator('div.opt-search-filters-check:has(h2.filter-title:has-text("Suburb")) button.opt-btn-link');
        await suburbShowAllButton.click();
    }

    public async selectFacilitySuburb(suburb: string) {
        await this.clickSuburbShowAllButton();
        await this.suburb(suburb).check();
    }

    public async selectFacility(facility: string) {
        //Find facility
        let found = false;
        let pageNumber = 1;

        while (true) {
            //await this.loader().waitFor({ state: 'hidden'});
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(5000);
            console.log("[INFO] Checking page "+ pageNumber +" for facility "+ facility);
            if (await this.facilityName(facility).isVisible()) {
                console.log("[INFO] Found facility in page "+ pageNumber);
                found = true;
                await this.facilityName(facility).click();
                break;
            }
            else {
                if (await this.facilityNextPageBtn().isDisabled()) {
                    console.warn("[WARN] Could not find facility "+ facility);
                    return;
                }
            }

            await this.facilityNextPageBtn().click();
            await this.page.waitForLoadState('networkidle');
            pageNumber++;
        }
    }




    

}