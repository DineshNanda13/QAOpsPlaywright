const {test, expect, request} = require("@playwright/test");
const {customTest} = require("../utilities/fixtures.js");

customTest('Fixtures demo', async ({authenticatedPage, createOrder, testDataForOrder})=>{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");

     await authenticatedPage.locator("[routerlink*='myorders']").first().click();
     await authenticatedPage.locator("tbody").first().waitFor();

     await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();

     console.log(testDataForOrder.productName);
});