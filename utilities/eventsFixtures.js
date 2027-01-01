const base = require("@playwright/test");
const { request } = require("node:http");
const eventPayload = {
    title: "Taylor Swift",
    description: "Concert",
    category: "Concert",
    city: "Mumbai",
    totalSeats: 515,
    eventDate: "2027-03-23T14:30:00.000Z",
    price: 8000,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Taylor_Swift_Eras_Tour_-_Arlington%2C_TX_-_Midnights_act_1.jpg",
    venue: "Wankhede Stadium",
};
const loginReqURL = "https://api.eventhub.rahulshettyacademy.com/api/auth/login";
const loginPayload = { email: "Paul@gmail.com", password: "Tube1234$" };
const eventReqURL = "https://api.eventhub.rahulshettyacademy.com/api/events";

exports.eventsCustomTest = base.test.extend({
    loginAuth: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();

        const webPage = "https://eventhub.rahulshettyacademy.com/login";
        const email = "Paul@gmail.com";
        const password = "Tube1234$";

        await page.goto(webPage);
        await page.getByPlaceholder("you@email.com").fill(email);
        await page.getByPlaceholder("••••••").fill(password);
        await page.getByText("Sign In").nth(1).click();

        // Provide authenticated page to the test
        await use(page);
        await context.close();
    },
    createEvent: async ({ request }, use) => {
        //Login API
        const loginResponse = await request.post(loginReqURL,
            {
                data: loginPayload
            });
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);

        //CreateEvent API
        const eventResponse = await request.post(eventReqURL,
            {
                data: eventPayload,
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                
            }
        );

        const eventResponseJson = await eventResponse.json();
        console.log(eventResponseJson);
        const title = eventResponseJson.data.title;

        await use(title);
    },
});