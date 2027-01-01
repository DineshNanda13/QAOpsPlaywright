import {Page, Locator} from '@playwright/test';

export class LoginPage{
    page: Page;
    userEmail: Locator;
    userPassword: Locator;
    signInBtn: Locator;

    constructor(page: Page){
        this.page = page;
        this.userEmail = page.locator("input#userEmail");
        this.userPassword = page.locator("input#userPassword");
        this.signInBtn = page.locator("input#login");
    }

    async goToWeb(){
        await this.page.goto
        ("https://rahulshettyacademy.com/client/#/auth/login");
    } 
    async validLogin(userName: string, userPassword: string){
        await this.userEmail.fill(userName);
        await this.userPassword.fill(userPassword);
        await this.signInBtn.click();
        await this.page.locator(".card-body b").first().waitFor();
    }
}
//module.exports = {LoginPage};
