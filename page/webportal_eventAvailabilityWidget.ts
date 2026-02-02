import { expect, Page } from "@playwright/test";
import ENV from "../utilities/env";
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")));


export default class eventAvailabilityWidget {
    
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    ticketPlusBtn = () => this.page.getByRole('button', { name: 'Plus' });
    ticketMinusBtn = () => this.page.getByRole('button', { name: 'Minus' });
    makeAnEnquiryButton = () => this.page.getByRole('button', { name: 'Make an enquiry' });
    addToCartButton = () => this.page.getByRole('button', { name: 'Add to cart' });
    bookButton = () => this.page.getByRole('button', { name: 'Book' });
    


    //Actions
    public async addTickets(numOfTickets: number) {
        for (let i = 0; i < numOfTickets; i++)
            await this.ticketPlusBtn().click();
        await this.page.waitForLoadState('networkidle');
    }

    public async makeEnquiry() {
        await this.page.waitForLoadState('networkidle');
        await this.makeAnEnquiryButton().click();
    }

    public async addSelectedTicketsToCart(){
        await this.page.waitForLoadState('networkidle');
        await this.addToCartButton().click();
        await this.bookButton().click();
    }

}