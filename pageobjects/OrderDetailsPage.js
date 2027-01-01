const { expect } = require("@playwright/test");

class OrderDetailsPage{
    constructor(page){
        this.page = page;
        this.orderIDField = page.locator(".col-text");
    }

    async verifyOrderID_DetailsPage(orderID){
        const orderIDSummary = await this.orderIDField.textContent();
        expect(orderID.includes(orderIDSummary)).toBeTruthy();
    }
}

module.exports = {OrderDetailsPage};