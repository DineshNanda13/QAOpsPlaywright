const {expect} = require("@playwright/test");

class ConfirmationPage{
    constructor(page){
        this.page = page;
        this.messageField = page.locator(".hero-primary");
        this.orderIDField = page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersPage = page.locator("[routerlink*='myorders']").first();
    }

    async verifyThankYouMsg(message){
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

module.exports = {ConfirmationPage};