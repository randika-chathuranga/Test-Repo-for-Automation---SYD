import { Page } from '@playwright/test';
import ENV from '../utilities/env';

export default class MyProfilePage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // NAVIGATION
  public async goto_myProfile() {
    const url = ENV.BASE_URL + '/Booking/SpaceBooking#/my-bookings/profile';
    console.log('[INFO] Opening ' + url);
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  };

  //Nav Bar
  userIcon = () => this.page.getByRole('button', { name: 'User icon', exact: false });
  logOutBtn = () => this.page.getByRole('button', { name: 'Log out' });

  //  HEADER LOCATORS 
  userProfileTitle = () => this.page.getByText('User profile');
  userNameHeading = () => this.page.getByRole('heading').nth(1);
  profileInfoText = () => this.page.getByText('Your profile information is');

  //  NAVIGATION LOCATORS 
  backLink = () => this.page.getByRole('link', { name: /Back/i });

  //  PROFILE SECTION 
  bookingsProfileHeading = () =>
    this.page.getByRole('heading', { name: 'Your bookings profile' });

  // ACCOUNT DETAILS 
  accountDetailsToggle = () =>
    this.page.getByRole('button', { name: 'Account details' });

  nameValue = () => this.page.locator('.summery-list-content').nth(0);
  emailValue = () => this.page.getByText(/@/);
  mobileValue = () => this.page.locator('div', { hasText: 'Mobile' }).locator('..');
  addressValue = () =>
    this.page
      .getByRole('heading', { name: 'Address', exact: true })
      .locator('..');
  concessionTypeValue = () => this.page.locator('app-summary-list').nth(4);

  // DOCUMENT MANAGEMENT 
  documentManagementToggle = () =>
    this.page.getByRole('button', { name: 'Document management' });

  documentInfoText = () => this.page.getByText('Access the documents saved to');
  documentTypeDropdown = () => this.page.getByText('Select document type');
  uploadFileButton = () => this.page.getByText('Add a file');

  // BOOKINGS & EVENTS 
  bookingsAndEventsHeading = () =>
    this.page.getByRole('heading', { name: 'Bookings and events' });

  upcomingBookingsTab = () => this.page.getByText('Upcoming bookings');
  pastBookingsTab = () => this.page.getByText('Past bookings');
  

  // FINANCIAL SUMMARY 
  financialSummaryHeading = () =>
    this.page.getByRole('heading', { name: 'Financial summary' });

  allTab = () => this.page.getByText('All', { exact: true });
  invoicesTab = () => this.page.getByText('Invoices');
  paymentHistoryTab = () => this.page.getByText('Payment history');
  totalOutstandingAmount = () => this.page.getByText('Total outstanding');

  //  ACTIONS 
  async clickUserIcon() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    await this.userIcon().click();
  }

  async clickLogoutBtn() {
    await this.logOutBtn().click();
  }

  async openAccountDetails() {
    await this.accountDetailsToggle().click();
    console.log('[INFO] Opened Account Details section');
  }

  async openDocumentManagement() {
    await this.documentManagementToggle().click();
    console.log('[INFO] Opened Document Management section');
  }

  async openUpcomingBookings() {
    await this.upcomingBookingsTab().click();
    console.log('[INFO] Opened Upcoming Bookings tab');
  }

  async openPastBookings() {
    await this.pastBookingsTab().click();
    console.log('[INFO] Opened Past Bookings tab');
  }

  async switchToInvoicesTab() {
    await this.invoicesTab().click();
    console.log('[INFO] Switched to Invoices tab');
  }

  async switchToPaymentHistoryTab() {
    await this.paymentHistoryTab().click();
    console.log('[INFO] Switched to Payment History tab');
  }
}
