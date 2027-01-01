const { Given, When, Then } = require('@cucumber/cucumber');
const {expect} = require("@playwright/test");

Given('User logs into Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {

    //********************Login***********************
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goToWeb();
    await loginPage.validLogin(username, password);
});

When('User adds {string} product to cart and navigate to cart page', async function (productName) {

    //************Dashboard**********************************
    const dashBoardPage = this.poManager.getDashBoardPage();
    await dashBoardPage.searchProductAddtoCart(productName);
    await dashBoardPage.navigateToCart();
});

Then('Verify {string} product is displayed in user cart and navigate to checkout page', async function (productName) {
    //**************Cart************************************
    const myCartPage = this.poManager.getMyCartPage();
    await myCartPage.checkProductVisibilityInCart(productName);
    await myCartPage.navigateToCheckout();
});

When('User {string} enter details and place the order and navigate to confirmation page', async function (username) {
    //************Checkout***********************************
    const checkoutPage = this.poManager.getCheckoutPage();
    await checkoutPage.addingPersonalInfo();
    await checkoutPage.verifyEmailId(username);
    await checkoutPage.addingShippingInfo("ind", "India");
    await checkoutPage.navigateToConfirmation();
});

Then('Verify Thankyou message & OrderID is displayed on Confirmation page and navigate to order history page', async function () {
    //***********Confirmation*******************************************
    const confirmationPage = this.poManager.getConfirmationPage();
    await confirmationPage.verifyThankYouMsg(" Thankyou for the order. ");
    this.orderID = await confirmationPage.getOrderID();
    console.log(this.orderID);
    await confirmationPage.navigateToOrderHistoryPage();
});

When('On order history page, confirm OrderID is Present and same as confirmation Page and navigate to Order details page', async function () {
    //************OrderHistory************************************
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.confirmOrderIDisPresent(this.orderID);
    await ordersHistoryPage.navigateToOrderDetailsPage(this.orderID);
});

Then('Verify same orderID is present on that page', async function () {
    //************OrderDetails************************************
    const orderDetailsPage = this.poManager.getOrderDetailsPage();
    await orderDetailsPage.verifyOrderID_DetailsPage(this.orderID);
});

Given('User tries to log into Ecommerce2 application with {string} and {string}', async function (username, password) {
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    //console.log(await this.page.title());
    await this.page.locator('input#username').fill(username);
    await this.page.locator("[type='password']").fill(password);
    await this.page.locator("#signInBtn").click();
});

Then('Verify Error message is displayed', async function () {
    //console.log(await page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});

