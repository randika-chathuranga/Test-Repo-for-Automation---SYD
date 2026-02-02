import { test, expect } from '@playwright/test';
import ENV from "../utilities/env";
import spaceSearchWidget from '../page/webportal_spaceSearchWidget';
import CIAM_LoginPage from '../page/webportal_CIAM_LoginPage';
import CIAM_CreateAnAccountPage from '../page/webportal_CIAM_CreateAnAccountPage';
import OPTIMO_CreateAnAccountFlow from '../page/webportal_OPTIMO_CreateAnAccount';
import MyProfilePage from '../page/MyProfilePage';
import bookingSubmissionSuccess from '../page/webportal_bookingSubmissionSuccessPage';
import { InboxDto } from 'mailslurp-client';

const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

// Use the below if tests are dependent on each other with the describe block
// Apply serial mode Globally within the test file -> test.describe.configure({ mode: 'serial' });
// To apply to a specific describe block, add the above code inside the describe block

//npm run sydsandbox tests/002-SignupAndSignin.spec.ts
test.describe('Sign up with a CIAM and a OPTIMO account', () => {
    let individualInbox: InboxDto;
    let orgInbox: InboxDto;
    test('[299652] Create CIAM account and an individual OPTIMO account ', async ({page , baseURL}) => {
        const spaceSearchWidgetPage = new spaceSearchWidget(page);
        const CIAM_LoginPg = new CIAM_LoginPage(page);
        const CIAM_CreateAnAccountPg = new CIAM_CreateAnAccountPage(page);
        const OPTIMO_CreateAnAccountFlowPage = new OPTIMO_CreateAnAccountFlow(page); 

        spaceSearchWidgetPage.goto_spaceSearchWidget();
        await spaceSearchWidgetPage.clickLoginRegister();
        await CIAM_LoginPg.clickCreateAccount();
        individualInbox = await CIAM_CreateAnAccountPg.validateEmail();
        await CIAM_CreateAnAccountPg.createCiamAccount();
        await CIAM_CreateAnAccountPg.skip2FactorAuthSetUp();
        await OPTIMO_CreateAnAccountFlowPage.createIndividualAccount();
        await expect(OPTIMO_CreateAnAccountFlowPage.successMsg()).toBeVisible();
        await page.pause();
    })
    test('[299655] Create CIAM account and a corporate OPTIMO account ', async ({page , baseURL}) => {
        const spaceSearchWidgetPage = new spaceSearchWidget(page);
        const CIAM_LoginPg = new CIAM_LoginPage(page);
        const CIAM_CreateAnAccountPg = new CIAM_CreateAnAccountPage(page);
        const OPTIMO_CreateAnAccountFlowPage = new OPTIMO_CreateAnAccountFlow(page); 

        spaceSearchWidgetPage.goto_spaceSearchWidget();
        await spaceSearchWidgetPage.clickLoginRegister();
        await CIAM_LoginPg.clickCreateAccount();
        orgInbox = await CIAM_CreateAnAccountPg.validateEmail();
        await CIAM_CreateAnAccountPg.createCiamAccount();
        await CIAM_CreateAnAccountPg.skip2FactorAuthSetUp();
        await OPTIMO_CreateAnAccountFlowPage.createOrgAccount();
        await expect(OPTIMO_CreateAnAccountFlowPage.successMsg()).toBeVisible();
        await page.pause();
    })
    test('[299653] Login to individual account and sign out', async ({page , baseURL}) => {
        const spaceSearchWidgetPage = new spaceSearchWidget(page);
        const CIAM_LoginPg = new CIAM_LoginPage(page);
        const myProfilePg = new MyProfilePage(page);
        const successPage = new bookingSubmissionSuccess(page);

        await spaceSearchWidgetPage.goto_spaceSearchWidget();
        await spaceSearchWidgetPage.clickLoginRegister();
        const password = clientTestData.newAccountDetails.password
        //for testing purposes 
        //await CIAM_LoginPg.loginToCIAM('22e63ab9-3cd1-4604-b42d-e318ff5f4a50','22e63ab9-3cd1-4604-b42d-e318ff5f4a50@mailslurp.biz',password);

        await CIAM_LoginPg.loginToCIAM(individualInbox.id,individualInbox.emailAddress, password);
        await spaceSearchWidgetPage.clickMyBookingsBtn();
        //My profile page
        await myProfilePg.clickUserIcon();
        await myProfilePg.clickLogoutBtn();
        await expect(page).toHaveURL(/l%2FCustomer%2FSignIn&client-request-id/); //better make this configurable as it can depend on the env
    })
})