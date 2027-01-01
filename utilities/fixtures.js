const base = require("@playwright/test");

const loginPayload = {
    userEmail: "Paul@gmail.com", 
    userPassword: "Tube1234$"
};

const orderPayload = {
    orders: 
    [
        {
            country: "India", 
            productOrderedId: "6960eac0c941646b7a8b3e68"
        }
    ]
}

exports.customTest = base.test.extend({
        authenticatedPage: async ({ browser }, use) => {

            const context = await browser.newContext();
            const page = await context.newPage();

            await page.goto("https://rahulshettyacademy.com/client");
            await page.locator("input#userEmail").fill("Paul@gmail.com");
            await page.locator("input#userPassword").fill("Tube1234$");
            await page.locator("input#login").click();
            await page.locator(".card-body b").first().waitFor();

            // Provide authenticated page to the test
            await use(page);

            await context.close();

        },
        createOrder: async ({ request }, use) => {
            //Login API
            const loginResponse =
                await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                    {
                        data: loginPayload
                    });
            const loginResponseJson = await loginResponse.json();
            const token = loginResponseJson.token;
            console.log(token);

            //CreateOrder API
            const orderResponse =
                await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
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
            const orderID = orderResponseJson.orders[0];

            await use({token, orderID});
        },
        testDataForOrder:{
            productName: "ADIDAS ORIGINAL",
            userEmail: "JennyFox@gmail.com",
            userPassword: "Fibe1234$"
        }
    }

)