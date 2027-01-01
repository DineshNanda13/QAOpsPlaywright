const {test, expect, request} = require("@playwright/test");
let token;
let webURLCall = "https://rahulshettyacademy.com/api/ecom/auth/login";
let oderWebURL = "https://rahulshettyacademy.com/api/ecom/order/create-order";
const loginPayload = {
    userEmail: "Paul@gmail.com", 
    userPassword: "Tube1234$"
}
const orderPayload = {
    orders: 
    [
        {
            country: "India", 
            productOrderedId: "6960eae1c941646b7a8b3ed3"
        }
    ]
}
let orderID;

test.beforeAll( async ()=> {
    const apiRequest = await request.newContext();
    //Login API
    const loginResponse = await apiRequest.post(webURLCall, 
        {
            data: loginPayload
        });

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

    //CreateOrder API
    const orderResponse = await apiRequest.post(oderWebURL, 
        {
            data: orderPayload,
            headers:{
                 'Authorization': token,
                 'Content-Type': 'application/json'
            },
        }
    );
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderID = orderResponseJson.orders[0];

});

test('API TEST', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.addInitScript(value =>{
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto("https://rahulshettyacademy.com/client/");

    /////
    await page.locator("[routerlink*='myorders']").first().click();
    
    await page.locator("tbody").first().waitFor();
    const rows = page.locator("tbody tr");
        
    for(let i = 0; i<await rows.count(); i++){
        const rowOrderID = await rows.nth(i).locator("th").textContent();
        if(orderID.includes(rowOrderID)){
        await rows.nth(i).locator("button").first().click();
        break;
        }
    }
    const orderIDSummary = await page.locator(".col-text").textContent();
    await page.pause();
    expect(orderID.includes(orderIDSummary)).toBeTruthy();
});