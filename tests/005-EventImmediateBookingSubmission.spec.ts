import { test, expect } from '@playwright/test';
import ENV from "../utilities/env";
import SpaceEnquiryDetails from '../page/webportal_enquiryDetailsPage';
import eventSearchWidget from '../page/webportal_EventSearchWidget';
import eventList from '../page/webportal_eventList';
import eventAvailabilityWidget from '../page/webportal_eventAvailabilityWidget';
import saveAttendeeDetails from '../page/webportal_attendeeDetailsPage';
import bookingSummaryDetails from '../page/webportal_bookingSummaryPage';
import TermsAndConditionsPage from '../page/webportal_TermsAndConditionPage';
import uploadDocuments from '../page/webportal_UploadDocumentsPage';
import howCanWeConnect from '../page/webportal_HowCanWeConnectPage';
import PaymentOptions from '../page/webportal_paymentOptionPage';
import PaymentDetails from '../page/webportal_paymentDetailPage';


const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));

//npm run sydsandbox tests/003-EventGuestEnquiryBokingSubmission.spec.ts
test.describe('Event booking - Attendee details form submit', () => {
    test('Submit the attendee details form ', async ({page , baseURL}) => {
        const enquiryDetailsPage = new SpaceEnquiryDetails(page);
        const eventSearchWidgetPage = new eventSearchWidget(page);
        const eventListPage = new eventList(page);
        const eventAvailabilityWidgetPage = new eventAvailabilityWidget(page);
        const saveAttendeeDetailsPage = new saveAttendeeDetails(page);
        const bookingSummaryPage = new bookingSummaryDetails(page);
        const howCanWeConnectPage = new howCanWeConnect(page);
        const uploadDocumentsPage = new uploadDocuments(page);
        const termsAndConditions = new TermsAndConditionsPage(page);
        const paymentOptionPage = new PaymentOptions(page);
        const PaymentDetailsPage = new PaymentDetails(page);


        eventSearchWidgetPage.goto_eventSearchWidget();
        await eventSearchWidgetPage.selectEventCategory(clientTestData.guestEventsBookAndPay.category)
        //await eventSearchWidgetPage.selectSuburb(clientTestData.guestEventsBookAndPay.suburb_01);
        await eventSearchWidgetPage.viewResults();
        await eventListPage.selectEvent(clientTestData.guestEventsBookAndPay.eventName);
        await eventAvailabilityWidgetPage.addTickets(1);
        await eventAvailabilityWidgetPage.addSelectedTicketsToCart();
        await bookingSummaryPage.clickAddAttendeeDetailsButton();
        await enquiryDetailsPage.enterGuestDetails();
        await enquiryDetailsPage.clickContinueButton();
        await saveAttendeeDetailsPage.checkAvailabilityOfAttendeeFields(clientTestData);
        await saveAttendeeDetailsPage.continueAfterAttendeeFormFill();
        await saveAttendeeDetailsPage.clickBookNowButtonFromCartPage();
        await enquiryDetailsPage.clickContinueButton();
        
        //Upload documents in the doc upload page
        await uploadDocumentsPage.clickDocTypeDropdown();
        await uploadDocumentsPage.selectDocType(clientTestData.documentTypes.PLI);
        await uploadDocumentsPage.uploadDoc(clientTestData.documentTypes.PLI);
        await uploadDocumentsPage.clickContinue();
        //How can you connect page
        await howCanWeConnectPage.checkPPN();
        await howCanWeConnectPage.clickContinue();
        await termsAndConditions.acceptTermsAndConditions();
        await paymentOptionPage.continueFromPaymentMethodPage();
        await PaymentDetailsPage.fillCardDetailsAndSubmitPayment(clientTestData.paymentGatewayCardDetails);
        await PaymentDetailsPage.continueFromPaymentConfirmationPage();
    })
})

