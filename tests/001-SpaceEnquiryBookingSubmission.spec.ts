import { test, expect } from '@playwright/test';
import ENV from "../utilities/env";
import spaceSearchWidget from '../page/webportal_spaceSearchWidget';
import spaceSearcList from '../page/webportal_spaceList';
import SpaceAvailabilityWidget from '../page/webportal_SpaceAvailabilityWidget';
import SpaceEnquiryDetails from '../page/webportal_enquiryDetailsPage';
import bookingSubmissionSuccess from '../page/webportal_bookingSubmissionSuccessPage';

const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

// Use the below if tests are dependent on each other with the describe block
// Apply serial mode Globally within the test file -> test.describe.configure({ mode: 'serial' });
// To apply to a specific describe block, add the above code inside the describe block

//npm run sydsandbox tests/001-SpaceGuestEnquiryBookingSubmission.spec.ts
test.describe('Space Booking enquiries', () => {
    test('[299650] Submit space booking enquiry as a guest ', async ({page , baseURL}) => {
        // Create instances of clases
        const spaceSearchWidgetPage = new spaceSearchWidget(page);
        const spaceSearcListPage = new spaceSearcList(page);
        const SpaceAvailabilityWidgetPage = new SpaceAvailabilityWidget(page);
        const spaceEnquiryDetailsPage = new SpaceEnquiryDetails(page);
        const bookingSubmissionSuccessPage = new bookingSubmissionSuccess(page);

        spaceSearchWidgetPage.goto_spaceSearchWidget();
        await spaceSearchWidgetPage.selectPackage(clientTestData.spaceSearchWidget.package_01);
        await spaceSearchWidgetPage.viewResults();
        await spaceSearcListPage.selectFacilitySuburb(clientTestData.SpaceListPage.suburb_02);
        await spaceSearcListPage.selectFacility(clientTestData.SpaceListPage.facility_01);
        await SpaceAvailabilityWidgetPage.selectDateAndTime();
        await SpaceAvailabilityWidgetPage.fillGroupSize(2);
        await SpaceAvailabilityWidgetPage.makeEnquiry();
        await spaceEnquiryDetailsPage.enterGuestDetails();
        await spaceEnquiryDetailsPage.enterEnquiryText();
        await spaceEnquiryDetailsPage.checkPPN();
        await spaceEnquiryDetailsPage.submitEnquiry();
        //Assertion
        await expect(page).toHaveURL(/\/SpaceBooking#\/success-page\?/);
        await expect(bookingSubmissionSuccessPage.successHeading()).toHaveText('Success');
        const bookingId = await bookingSubmissionSuccessPage.getBookingID();
        console.log('[INFO] BOOKING REFERENCE ' + bookingId);
    });

    
})

