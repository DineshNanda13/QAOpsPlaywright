const { expect } = require("playwright/test");
const {customTest} = require("../utilities/fixtures.js");

const actualURL = "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*";
const orderIDFromAnotherAccount = "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b2b7e77e8731b3270ef6886";

customTest('Security Test Request Intercept', async ({authenticatedPage})=>{
    
    await authenticatedPage.locator("[routerlink*='myorders']").first().click();

    await authenticatedPage.route(actualURL,
        async route => {
            //Mocking URL here
            await route.continue({url: orderIDFromAnotherAccount});
        }
    );
        
    await authenticatedPage.locator("button:has-text('View')").first().click();
    await authenticatedPage.waitForResponse(orderIDFromAnotherAccount);
    
    await expect(authenticatedPage.getByText("You are not authorize to view this order"))
    .toBeVisible();
});