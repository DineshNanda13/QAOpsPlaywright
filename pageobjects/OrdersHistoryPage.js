const { expect } = require("@playwright/test");

class OrdersHistoryPage {
    constructor(page) {
        this.page = page;
        this.allOrderIDs = page.locator("tbody tr th");
    }

    async confirmOrderIDisPresent(orderID) {
        const cleanOrderID = orderID.replace(/[^a-zA-Z0-9]/g, "");
        await expect(
            this.allOrderIDs.filter({ hasText: cleanOrderID })).
            toHaveCount(1);
    }

    async navigateToOrderDetailsPage(orderID) {
        await this.page.locator("tbody").first().waitFor();
        const rows = this.page.locator("tbody tr");

        for (let i = 0; i < await rows.count(); i++) {

            const rowOrderID = await rows.nth(i).locator("th").textContent();
            if (orderID.includes(rowOrderID)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }

}

module.exports = { OrdersHistoryPage };