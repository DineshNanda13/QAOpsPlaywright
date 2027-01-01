import {expect, Locator, Page} from '@playwright/test';

export class OrderDetailsPage{
    page: Page;
    orderIDField: Locator;

    constructor(page: Page){
        this.page = page;
        this.orderIDField = page.locator(".col-text");
    }

    async verifyOrderID_DetailsPage(orderID: any){
        const orderIDSummary: any = await this.orderIDField.textContent();
        expect(orderID.includes(orderIDSummary)).toBeTruthy();
    }
}

//module.exports = {OrderDetailsPage};