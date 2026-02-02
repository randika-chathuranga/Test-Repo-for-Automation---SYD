import { test, expect } from '@playwright/test';
import ENV from "../utilities/env";
import SpaceEnquiryDetails from '../page/webportal_enquiryDetailsPage';
import eventSearchWidget from '../page/webportal_EventSearchWidget';
import eventList from '../page/webportal_eventList';
import eventAvailabilityWidget from '../page/webportal_eventAvailabilityWidget';
import bookingSubmissionSuccess from '../page/webportal_bookingSubmissionSuccessPage';
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));

//npm run sydsandbox tests/003-EventGuestEnquiryBokingSubmission.spec.ts
test.describe('Event booking enquiries', () => {
    test('[299651] Submit event booking enquiry as a guest ', async ({page , baseURL}) => {
        const enquiryDetailsPage = new SpaceEnquiryDetails(page);
        const eventSearchWidgetPage = new eventSearchWidget(page);
        const eventListPage = new eventList(page);
        const eventAvailabilityWidgetPage = new eventAvailabilityWidget(page);
        const bookingSubmissionSuccessPage = new bookingSubmissionSuccess(page);

        eventSearchWidgetPage.goto_eventSearchWidget();
        await eventSearchWidgetPage.selectEventCategory(clientTestData.eventEnquiry.category);
        await eventSearchWidgetPage.viewResults();
        await eventListPage.selectEvent(clientTestData.eventEnquiry.eventName);
        await eventAvailabilityWidgetPage.addTickets(2);
        await eventAvailabilityWidgetPage.makeEnquiry();
        await enquiryDetailsPage.enterGuestDetails();
        await enquiryDetailsPage.enterEnquiryText();
        await enquiryDetailsPage.checkPPN();
        await enquiryDetailsPage.submitEnquiry();
        //Assertion
        await expect(page).toHaveURL(/\/EventBooking#\/success-page\?/);
        const bookingID = await bookingSubmissionSuccessPage.getBookingID();
        console.log('[INFO] BOOKING REFERENCE ' + bookingID);
    })
})