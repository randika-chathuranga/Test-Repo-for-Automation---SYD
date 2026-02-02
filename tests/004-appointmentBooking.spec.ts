import { expect, test } from "@playwright/test";
import AppointmentHomePage from "../page/AppointmentHomePage";
import AppointmentDetailsPage from "../page/AppointmentDetailsPage";
import BookingProfilePage from "../page/AppointmentBookingProfilePage";
import BookingConfirmPage from "../page/AppointmentBookingConfirmPage";
import SpaceAvailabilityWidget from "../page/webportal_SpaceAvailabilityWidget";
import bookingSubmissionSuccess from "../page/webportal_bookingSubmissionSuccessPage";
import ENV from "../utilities/env";
const data = require("../clientTestData/" + ENV.ENV + ".json");


//npm run sydsandbox tests/004-appointmentBooking.spec.ts
test.describe('Appointment booking flow', () => {
  test("Submit In person appointment booking flow as Guest User", async ({ page }) => {

    const home = new AppointmentHomePage(page);
    const details = new AppointmentDetailsPage(page);
    const profile = new BookingProfilePage(page);
    const confirm = new BookingConfirmPage(page);
    const widget = new SpaceAvailabilityWidget(page);
    const bookingSubmissionSuccessPage = new bookingSubmissionSuccess(page); 

    await home.goto_appointmentHome();
    await home.selectAppointmentType(data.appointment.In_person_appointment);
    await home.selectLocation(data.appointment.location);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    await widget.selectDateFromCurrentMonth();
    await home.clickBookNow();
    await details.fillEnquiry(data.appointment.enquiry);
    await details.clickContinue();
    await profile.fillProfileDetails(
      data.appointment.firstName,
      data.appointment.lastName,
      data.appointment.mobile,
      data.appointment.email
    );
    await profile.acceptPrivacy();
    await profile.clickContinue();
    //Assertion
    await expect(page).toHaveURL(/\/AppointmentBooking#\/booking-confirm/);
    await expect(bookingSubmissionSuccessPage.successHeading()).toHaveText('Success');
    const bookingID = await bookingSubmissionSuccessPage.getBookingID();
    console.info('[INFO] BOOKING REFERENCE ' + bookingID);
  });

  test("Submit Planning advice phone call appointment booking flow as Guest User", async ({ page }) => {

    const home = new AppointmentHomePage(page);
    const details = new AppointmentDetailsPage(page);
    const profile = new BookingProfilePage(page);
    const confirm = new BookingConfirmPage(page);
    const widget = new SpaceAvailabilityWidget(page);
    const bookingSubmissionSuccessPage = new bookingSubmissionSuccess(page);

    await home.goto_appointmentHome();
    await home.selectAppointmentType(data.appointment.Planning_advice_phone_call);
    await page.waitForTimeout(2000);
    await widget.selectDateFromCurrentMonth();
    await home.clickBookNow();
    await details.fillApplicationType(data.appointment.typeOfApplication);
    await details.selectSuburb(data.appointment.suburb_option);
    await details.fillLotAndDpSpNumber(data.appointment.lotAndDpSpNumber);
    await details.fillDevelopmentAddress(data.appointment.developmentAddress);
    await details.FillAdviceDescription(data.appointment.adviceDescription);
    await details.clickContinue();
    await profile.fillProfileDetails(
      data.appointment.firstName,
      data.appointment.lastName,
      data.appointment.mobile,
      data.appointment.email
    );
    await profile.acceptPrivacy();
    await profile.clickContinue();
    //Assertion
    await expect(page).toHaveURL(/\/AppointmentBooking#\/booking-confirm/);
    await expect(bookingSubmissionSuccessPage.successHeading()).toHaveText('Success');
    await page.pause();
    const bookingID = await bookingSubmissionSuccessPage.getBookingID();
    await console.log('[INFO] BOOKING REFERENCE ' + bookingID); 
  });
  
})
