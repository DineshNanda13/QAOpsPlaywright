import {expect, Page, Locator} from '@playwright/test';

export class CheckoutPage {
    page: Page;
    monthYear_dropdown: Locator;
    emailId: Locator;
    dropdown: Locator;
    submit: Locator;

    constructor(page: Page) {
        this.page = page;
        this.monthYear_dropdown = page.locator(".input.ddl");
        this.emailId = page.locator(".user__name [type='text']").first();
        this.dropdown = page.locator(".ta-results");
        this.submit = page.locator(".action__submit");
    }
    async addingPersonalInfo() {
        await this.monthYear_dropdown.first().selectOption("06");
        await this.monthYear_dropdown.last().selectOption("27");
        await this.page.locator(".field.small .input.txt").nth(0).fill("237");
        await this.page.locator(".row div.field input[type='text']").nth(2).fill("Paul White")
        await this.page.locator(".field.small .input.txt").nth(1).fill("rahulshettyacademy");
        await this.page.locator("button[type='submit']").click();
        await this.page.locator(".mt-1.mt-1.ng-star-inserted").first().waitFor();
    }
    async verifyEmailId(username: string){
        await expect(this.emailId).toHaveText(username);
    }
    async addingShippingInfo(countryCode: string,countryName: string) {
        await this.page.locator("input[placeholder*='Country']").pressSequentially(countryCode, { delay: 150 });
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();

        for (let i = 0; i < optionsCount; i++) {
            let text: string = (await this.dropdown.locator("button")
            .nth(i).textContent())?? "";
            if (text.trim() == countryName) {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }
    }
    async navigateToConfirmation(){
        await this.submit .click();
    }
}

//module.exports = { CheckoutPage };