import {expect, Page, Locator} from '@playwright/test';

export class ConfirmationPage{
    page: Page;
    messageField: Locator;
    orderIDField: Locator;
    ordersPage: Locator;

    constructor(page: Page){
        this.page = page;
        this.messageField = page.locator(".hero-primary");
        this.orderIDField = page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersPage = page.locator("[routerlink*='myorders']").first();
    }

    async verifyThankYouMsg(message: string){
        await expect(this.messageField).toHaveText(message);
    }
    async getOrderID(){
        const orderID = await this.orderIDField.textContent();
        return orderID;
    }
    async navigateToOrderHistoryPage(){
        await this.ordersPage.click();
    }
}

//module.exports = {ConfirmationPage};