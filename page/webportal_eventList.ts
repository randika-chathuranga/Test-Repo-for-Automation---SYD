import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
//const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));

export default class eventList {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }
    //Locators
    eventName = (event: string) => this.page.getByRole('heading', { name: event });
    eventNextPageBtn = () => this.page.getByRole('button', { name: 'next page' });
    loader = () => this.page.locator('mat-spinner');


    //Actions
    public async selectEvent(event: string) {
        //Find event
        let found = false;
        let pageNumber = 1;
    
        while (true) {
            await this.loader().waitFor({ state: 'hidden'});
            console.log("[INFO] Checking page "+ pageNumber +" for event "+ event);
            //await this.page.pause();
            if (await this.eventName(event).isVisible()) {
                console.log("[INFO] Found event in page "+ pageNumber);
                found = true;
                await this.eventName(event).click();
                break;
            }
            else {
                if (await this.eventNextPageBtn().isDisabled()) {
                    console.log("[WARN] Could not find event "+ event);
                    break;
                }
            }

            await this.eventNextPageBtn().click();
            await this.page.waitForLoadState('networkidle');
            pageNumber++;
        }
    }


}
