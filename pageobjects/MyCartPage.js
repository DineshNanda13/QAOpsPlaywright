const {expect} = require('@playwright/test');

class MyCartPage{

    constructor(page){
        this.page = page;
        this.checkout = page.locator("text=Checkout");
    }

    async checkProductVisibilityInCart(productName){
        const bool = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
        expect(bool).toBeTruthy();
    }

    async navigateToCheckout(){
        await this.checkout.click();
    }
}

module.exports = {MyCartPage};