import {expect, Locator, Page} from '@playwright/test';

export class OrdersHistoryPage {
    page: Page;
    allOrderIDs: Locator;

    constructor(page: Page) {
        this.page = page;
        this.allOrderIDs = page.locator("tbody tr th");
    }

    async confirmOrderIDisPresent(orderID: any) {
        const cleanOrderID = orderID.replace(/[^a-zA-Z0-9]/g, "");
        await expect(
            this.allOrderIDs.filter({ hasText: cleanOrderID })).
            toHaveCount(1);
    }

    async navigateToOrderDetailsPage(orderID: any) {
        await this.page.locator("tbody").first().waitFor();
        const rows = this.page.locator("tbody tr");

        for (let i = 0; i < await rows.count(); i++) {

            const rowOrderID: any = await rows.nth(i).locator("th").textContent();
            if (orderID.includes(rowOrderID)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }

}

//module.exports = { OrdersHistoryPage };