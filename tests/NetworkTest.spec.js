const { expect } = require("playwright/test");
const {customTest} = require("../utilities/fixtures.js");
const { json } = require("node:stream/consumers");
const fakePayloadOrders = 
{
    data:[],
    message:"No Orders"
}
let urlToListen = 
"https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*";

customTest('Network Response Test', async ({authenticatedPage})=>{

    await authenticatedPage.route(urlToListen,
        async route => {
            const actualResponse = await route.fetch();
            route.fulfill({actualResponse, json: fakePayloadOrders});
        }
    );
    
    await authenticatedPage.locator("[routerlink*='myorders']").first().click();
   
    await authenticatedPage.waitForResponse(urlToListen);
    
    const noOrdersText = await authenticatedPage.locator(".mt-4").textContent()
    console.log(noOrdersText);
    await expect(authenticatedPage.locator(".mt-4")).toBeVisible();
});