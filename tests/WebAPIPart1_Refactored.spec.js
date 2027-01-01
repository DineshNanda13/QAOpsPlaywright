const {test, expect, request}  = require("@playwright/test");
const {customTest} = require("../utilities/fixtures.js");

customTest('API Tests Place order', async ({page, createOrder})=> {
    
    await page.addInitScript(value =>{
        window.localStorage.setItem('token', value)

    }, createOrder.token);
    
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("[routerlink*='myorders']").first().click();
    await page.locator("tbody").first().waitFor();

    await page.locator("tbody tr").filter({hasText: createOrder.orderID})
    .getByRole("button",{name: 'View'}).click();

    const orderIDSummary = await page.locator(".col-text").textContent();
    await page.pause();
    expect(createOrder.orderID.includes(orderIDSummary)).toBeTruthy();

});
