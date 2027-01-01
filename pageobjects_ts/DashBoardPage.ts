import {Page, Locator} from '@playwright/test';

export class DashBoardPage{
    page: Page;
    productsTitles: Locator;
    products: Locator;
    cart: Locator;

    constructor(page: Page){
        this.page = page;
        this.productsTitles = page.locator(".card-body b");
        this.products = page.locator(".card-body");
        this.cart = page.locator("button[routerlink*='cart']");
    }

    async searchProductAddtoCart(productName: string){
        const titles = await this.productsTitles.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for(let i=0; i<count; i++){
            if(await this.products.nth(i).locator("b").textContent() == productName){
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }
    async navigateToCart(){
        await this.cart.click();
        await this.page.locator("div li").first().waitFor();
    }
}
//module.exports = {DashBoardPage};
