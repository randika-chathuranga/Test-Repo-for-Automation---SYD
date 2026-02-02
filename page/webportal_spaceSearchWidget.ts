import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));

export default class spaceSearchWidget {
    page: Page //Every object created from this class will have a property called page that’s of type Page.

    constructor(page: Page) {
        this.page = page;
    }

    //open the space search widget page
    public async goto_spaceSearchWidget() {
        const spaceSearchWidgetURL = ENV.BASE_URL+"/SpaceBooking#/space-search"
        console.log("[INFO] Opening "+ spaceSearchWidgetURL)
        await this.page.goto(spaceSearchWidgetURL);
    }

    //Locators
    activityDropdown = () => this.page.getByText('Select an option');
    viewResultsBtn = () => this.page.getByRole('button', { name: ' View results' });
    loginRegisterBtn = () => this.page.getByRole('button', { name: 'User Icon Green Log in /' });
    myBookingsBtn = () => this.page.getByRole('button', { name: 'My bookings' });

    //Actions
    public async selectPackage(packageName: string) {
        await this.page.waitForLoadState('networkidle')
        await this.activityDropdown().click();
        await this.page.getByRole('option', { name: packageName , exact: true }).click();
        console.log("[INFO] Selected package "+ packageName);
    }

    public async viewResults() {
        await this.viewResultsBtn().click();
        console.log("[INFO] Searching for results...")
    }

    public async clickLoginRegister() {
        await this.page.waitForLoadState('networkidle');
        await this.loginRegisterBtn().click();
        console.log('[INFO] Navigating to the CIAM login page...')
        await this.page.waitForLoadState('networkidle');
    }

    public async clickMyBookingsBtn () {
        await this.page.waitForLoadState('networkidle');
        console.log('[INFO] Navigating to My Profile page...');
        await this.page.waitForLoadState('networkidle');

        try {
            const urlSubString = 'my-bookings/profile';
            await Promise.all([
            this.page.waitForURL(
                url => url.toString().includes(urlSubString),{ timeout: 8000 }
            ),
            this.myBookingsBtn().click()
        ]);
        console.log('[INFO] Sucessfully redirected to the My Profile page.');
        } catch {
            console.error('Error redirecting to the My Profile page.');
        }
    }


}

  //await page.getByText('Select an option').click();
  //await page.getByRole('option', { name: 'Filming' }).click();
  //await page.getByRole('button', { name: ' View results' }).click();