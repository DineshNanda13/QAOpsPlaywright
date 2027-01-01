import {expect, Locator, Page} from '@playwright/test';

export class MyCartPage{
    page: Page;
    checkout: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkout = page.locator("text=Checkout");
    }

    async checkProductVisibilityInCart(productName: string){
        const bool = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
        expect(bool).toBeTruthy();
    }

    async navigateToCheckout(){
        await this.checkout.click();
    }
}

//module.exports = {MyCartPage};