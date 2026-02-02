import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";


export default class webportalBookingView {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /* -------------------- Navigation -------------------- */

  async gotoSpaceSearch() {
    await this.page.goto(
      "https://cityofsydney-sandbox-web.azurewebsites.net/webportal/Booking/SpaceBooking#/space-search"
    );
    await this.page.waitForLoadState("networkidle");
  }

  /* -------------------- Locators -------------------- */

  myBookingsBtn = () =>
    this.page.getByRole("button", { name: "My bookings" });

  firstBookingBtn = () =>
    this.page.locator("button.opt-dashboard-request-card-title").first()

  bookingDetailsBtn = () =>
    this.page.getByRole("button", { name: "Booking details" });

  paymentDetailsBtn = () =>
    this.page.getByRole("button", { name: "Payment details" });

  invoiceText = () => this.page.getByText("Invoice:");
  downloadInvoiceBtn = () =>
    this.page.getByRole("button", { name: /download invoice/i });

  bookingDocumentsBtn = () =>
    this.page.getByRole("button", { name: "Booking documents" });

  pdfIconBtn = () =>
    this.page.getByRole("button", { name: "pdf icon" });

  downloadPaymentPdfBtn = () =>
  this.page.getByRole("button", { name: "download Payment: Credit Card" });


  /* -------------------- Actions -------------------- */

  async openMyBooking() {
    await this.myBookingsBtn().click();
    await this.firstBookingBtn().click();
  }

  async openBookingDetails() {
    await this.bookingDetailsBtn().click();
  }

  async openPaymentDetails() {
    await this.paymentDetailsBtn().click();
  }
  
  async openBookingDocuments() {
    await this.bookingDocumentsBtn().click();
  }

  async downloadInvoicePdf() {
    const popupPromise = this.page.waitForEvent("popup");
    await this.pdfIconBtn().click();
    await popupPromise;

    const downloadPromise = this.page.waitForEvent("download");
    await this.downloadInvoiceBtn().click();
    await downloadPromise;
  }

  async downloadPaymentPdf() {
    const paymentPopupPromise = this.page.waitForEvent("popup");
    await this.pdfIconBtn().first().click();
    await paymentPopupPromise;

    const paymentDownloadPromise = this.page.waitForEvent("download");
    await this.downloadPaymentPdfBtn().click();
    await paymentDownloadPromise;

  }
}
