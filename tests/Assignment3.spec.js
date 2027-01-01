const { test, expect, request } = require("@playwright/test");

const loginReqURL = "https://api.eventhub.rahulshettyacademy.com/api/auth/login";
const loginPayload = {email: "Paul@gmail.com", password: "Tube1234$"};
let token;
let yahooBookingId;

const eventReqURL = "https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12";
const bookReqURL = "https://api.eventhub.rahulshettyacademy.com/api/bookings";

test.beforeAll(async ()=>{
    const apiContext = await request.newContext();
    //Login API
    const loginResponse = await apiContext.post(loginReqURL,
            {
                data: loginPayload
            }
        );
        expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        token = loginResponseJson.token;
        console.log(token);

        //Events API
        const eventsResponse = await apiContext.get(eventReqURL,
            {
                headers: {
                'Authorization': `Bearer ${token}`
            },
            }
        );
        expect(eventsResponse.ok()).toBeTruthy();
        const eventsResponseJson = await eventsResponse.json();
        const eventID = eventsResponseJson.data[0].id;
        console.log(eventID);

        //Create Booking
        const createBookingResponse = await apiContext.post(bookReqURL,
            {
                data:{
                    customerName: "Yahoo User", 
                    customerEmail: "Paul@gmail.com", 
                    customerPhone: "4382304939", 
                    eventId: eventID,
                    quantity: 1
                },
                headers: {
                'Authorization': `Bearer ${token}`
            },
            }
        );
        expect(createBookingResponse.ok()).toBeTruthy();
        const createBookingResponseJson = await createBookingResponse.json();
        yahooBookingId = createBookingResponseJson.data.id;
        console.log(yahooBookingId);

    }
    
);
test('Forbidden users', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.addInitScript(value=>{
        window.localStorage.setItem('eventhub_token', value)
    },token);
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    
    //log out
    await page.locator("button#logout-btn").click();
    //login
    await page.getByPlaceholder("you@email.com").fill("Robert@gmail.com");
    await page.getByPlaceholder("••••••").fill("Fibe1234$");
    await page.getByText("Sign In").nth(1).click();
    //
    page.waitForResponse(response =>
    response.url().includes(`/api/bookings/${yahooBookingId}`));

    await page.goto(`https://api.eventhub.rahulshettyacademy.com/api/bookings/${yahooBookingId}`);
    await expect(page.getByText('Unauthorized')).toBeVisible();
    await page.pause();

});

