const { test } = require("@playwright/test");
const { customtest } = require("../utils/test-base");

const { POManager } = require("../pageobjects/POManager");
// JSON.parse -> CONVERTS JSONS TO JS OBJECT
//Here, JSON -> String -> JS Object
const dataset = JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")));

for (const data of dataset) {
    test(`End to End Tests for ${data.productName}`, async ({ page }) => {
        const poManager = new POManager(page);
        //************Login***********************
        const loginPage = poManager.getLoginPage();
        await loginPage.goToWeb();
        await loginPage.validLogin(data.username, data.password);
        //************Dashboard**********************************
        const dashBoardPage = poManager.getDashBoardPage();
        await dashBoardPage.searchProductAddtoCart(data.productName);
        await dashBoardPage.navigateToCart();
        //**************Cart************************************
        const myCartPage = poManager.getMyCartPage();
        await myCartPage.checkProductVisibilityInCart(data.productName);
        await myCartPage.navigateToCheckout();
        //************Checkout***********************************
        const checkoutPage = poManager.getCheckoutPage();
        await checkoutPage.addingPersonalInfo();
        await checkoutPage.verifyEmailId(data.username);
        await checkoutPage.addingShippingInfo("ind", "India");
        await checkoutPage.navigateToConfirmation();
        //***********Confirmation*******************************************
        const confirmationPage = poManager.getConfirmationPage();
        await confirmationPage.verifyThankYouMsg(" Thankyou for the order. ");
        const orderID = await confirmationPage.getOrderID();
        console.log(orderID);
        await confirmationPage.navigateToOrderHistoryPage();
        //************OrderHistory************************************
        const ordersHistoryPage = poManager.getOrdersHistoryPage();
        await ordersHistoryPage.confirmOrderIDisPresent(orderID);
        await ordersHistoryPage.navigateToOrderDetailsPage(orderID);
        //************OrderDetails************************************
        const orderDetailsPage = poManager.getOrderDetailsPage();
        await orderDetailsPage.verifyOrderID_DetailsPage(orderID);
    });
}

customtest(`End to End Tests`, async ({ page, testDataForOrder }) => {
    const poManager = new POManager(page);
    //************Login***********************
    const loginPage = poManager.getLoginPage();
    await loginPage.goToWeb();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
    //************Dashboard**********************************
    const dashBoardPage = poManager.getDashBoardPage();
    await dashBoardPage.searchProductAddtoCart(testDataForOrder.productName);
    await dashBoardPage.navigateToCart();
    //**************Cart************************************
    const myCartPage = poManager.getMyCartPage();
    await myCartPage.checkProductVisibilityInCart(testDataForOrder.productName);
    await myCartPage.navigateToCheckout();
    //************Checkout***********************************
    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.addingPersonalInfo();
    await checkoutPage.verifyEmailId(testDataForOrder.username);
    await checkoutPage.addingShippingInfo("ind", "India");
    await checkoutPage.navigateToConfirmation();
    //***********Confirmation*******************************************
    const confirmationPage = poManager.getConfirmationPage();
    await confirmationPage.verifyThankYouMsg(" Thankyou for the order. ");
    const orderID = await confirmationPage.getOrderID();
    console.log(orderID);
    await confirmationPage.navigateToOrderHistoryPage();
    //************OrderHistory************************************
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.confirmOrderIDisPresent(orderID);
    await ordersHistoryPage.navigateToOrderDetailsPage(orderID);
    //************OrderDetails************************************
    const orderDetailsPage = poManager.getOrderDetailsPage();
    await orderDetailsPage.verifyOrderID_DetailsPage(orderID);
});
