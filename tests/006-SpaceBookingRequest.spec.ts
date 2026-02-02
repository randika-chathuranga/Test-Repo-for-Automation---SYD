import { test, expect } from '@playwright/test';
import ENV from "../utilities/env";
import spaceSearchWidget from '../page/webportal_spaceSearchWidget';
import CIAM_LoginPage from '../page/webportal_CIAM_LoginPage';
import { InboxDto } from 'mailslurp-client';
import spaceSearcList from '../page/webportal_spaceList';
import SpaceAvailabilityWidget from '../page/webportal_SpaceAvailabilityWidget';
import BookingSummaryDetails from '../page/webportal_bookingSummaryPage';
import SpaceEnquiryDetails from '../page/webportal_enquiryDetailsPage';
import uploadDocuments from '../page/webportal_UploadDocumentsPage';
import howCanWeConnect from '../page/webportal_HowCanWeConnectPage';
import bookingSubmissionSuccess from '../page/webportal_bookingSubmissionSuccessPage';
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));

//npm run sydsandbox tests/005-SpaceBookingRequest.spec.ts
test.describe('Submit space booking request', () => {
    test('Submit space booking request as a guest user with document upload', async ({page , baseURL}) => {
        const spaceSearchWidgetPage = new spaceSearchWidget(page);
        const spaceSearcListPage = new spaceSearcList(page);
        const SpaceAvailabilityWidgetPage = new SpaceAvailabilityWidget(page);
        const bookingSummaryPage = new BookingSummaryDetails(page);
        const yourDetailsPage = new SpaceEnquiryDetails(page);
        const uploadDocumentsPage = new uploadDocuments(page);
        const howCanWeConnectPage = new howCanWeConnect(page);
        const bookingSubmissionSuccessPage = new bookingSubmissionSuccess(page);

        spaceSearchWidgetPage.goto_spaceSearchWidget();
        await spaceSearchWidgetPage.selectPackage(clientTestData.spaceSearchWidget.bookingRequest.package_01);
        await spaceSearchWidgetPage.viewResults();
        await spaceSearcListPage.selectFacilitySuburb(clientTestData.SpaceListPage.bookingRequest.suburb_01);
        await spaceSearcListPage.selectFacility(clientTestData.SpaceListPage.bookingRequest.facility_01);
        await SpaceAvailabilityWidgetPage.selectDateAndTime();
        await SpaceAvailabilityWidgetPage.fillGroupSize(2);
        await SpaceAvailabilityWidgetPage.addToCart();
        await SpaceAvailabilityWidgetPage.book();
        //Booking  summary page
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        await bookingSummaryPage.clickBookNowButton();
        //Your details page
        await yourDetailsPage.enterGuestDetails();
        await yourDetailsPage.clickContinueButton();     
        //Upload documents in the doc upload page
        await uploadDocumentsPage.clickDocTypeDropdown();
        await uploadDocumentsPage.selectDocType(clientTestData.documentTypes.PLI);
        await uploadDocumentsPage.uploadDoc(clientTestData.documentTypes.PLI);
        await uploadDocumentsPage.clickContinue();
        //How can you connect page
        await howCanWeConnectPage.checkPPN();
        await howCanWeConnectPage.clickContinue();
        //Assertion
        await expect(page).toHaveURL(/\/SpaceBooking#\/booking-request-submit/, {
            timeout: 20000,
        });
        await expect(bookingSubmissionSuccessPage.successHeading()).toHaveText("We've received your booking request");
        //Booking ID is not displayed in the booking request submit success box
        //const bookingID = await bookingSubmissionSuccessPage.getBookingID();
        //console.log('[INFO] BOOKING REFERENCE ' + bookingID);
    })
})