const {test, expect, request}  = require("@playwright/test");
const loginPayload = {
    userEmail: "Paul@gmail.com", 
    userPassword: "Tube1234$"
};
let token;
let orderID; 

const orderPayload = {
    orders: 
    [
        {
            country: "Cuba", 
            productOrderedId: "6960eac0c941646b7a8b3e68"
        }
    ]
}

test.beforeAll( async ()=>{
    const apiContext = await request.newContext();
    //Login API
    const loginResponse = 
    await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayload
        });
        expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        token = loginResponseJson.token;
        console.log(token);

    //CreateOrder API
    const orderResponse = 
    await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderPayload,
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            },
        }
    )
    
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderID = orderResponseJson.orders[0];
});

test.beforeEach( ()=>{
    
});

test('@API Tests Place order', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.addInitScript(value =>{
        window.localStorage.setItem('token', value)

    }, token);
    
    await page.goto("https://rahulshettyacademy.com/client/");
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
