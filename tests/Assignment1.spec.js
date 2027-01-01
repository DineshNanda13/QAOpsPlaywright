const {test, expect}  = require("@playwright/test");

test('BookingFlow Refund Eligible', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    const webPage = "https://eventhub.rahulshettyacademy.com/login";
    const email = "Paul@gmail.com";
    const password = "Tube1234$";
    let seats = "195";
    let seatsInt = parseInt(seats);
    /*Backstreet Boys
    const imageURL = "https://s.hdnux.com/photos/27/23/65/6110531/4/1200x0.jpg";*/
    /*Pitbull*/
    const imageURL = "https://images.dog.ceo/breeds/pitbull/20190710_143021.jpg";
    /*************************Sign In*********************************/
    await page.goto(webPage);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByPlaceholder("••••••").fill(password);
    await page.getByText("Sign In").nth(1).click();
    
    /************Click Manage booking under Admin******************************/
    await page.getByText("Admin").click();
    await page.locator("a[href*='admin']").nth(0).click();

    /************Fill the form for New Event**********************************/
    await page.locator("input#event-title-input").fill("Backstreet Boys");
    await page.getByPlaceholder("Describe the event…").fill("Live concert");
    await page.getByLabel("category").selectOption("Concert");
    await page.getByLabel("city").fill("Ahmedabad");
    await page.getByLabel("venue").fill("Narendra Modi Stadium");
    await page.getByRole('textbox', { name: 'Event Date & Time*' })
    .fill('2027-02-06T20:00');
    await page.locator("input[id='price-($)']").fill("3000");
    await page.locator("input[id='total-seats']").fill(seats);
    await page.locator("input[id='image-url-(optional)']").fill(imageURL);
    await page.getByRole("button", {name: '+ Add Event'}).click();

    /************Go to Events page & click on Book now*************************/
    await page.locator("a[id='nav-events']").click();
    await page.locator(".p-4.flex.flex-col.flex-1").filter({hasText: 'Backstreet Boys'})
    .getByRole("link",{name:'Book Now'}).click();

    /*******************************Book Event*******************************/
    await page.locator("input#customerName").fill("Paul White");
    await page.locator("input#customer-email").fill(email);
    await page.locator("input#phone").fill("438-919-2324");
    await page.getByRole("button", {name:'Confirm Booking'}).click();

    /*************Go to Home & Verify the booking*******************************/
    await page.getByRole("link",{name:'Home'}).click();
    let seatsLeft = await page.locator(".p-4.flex.flex-col.flex-1")
    .filter({hasText:'Backstreet Boys'})
    .getByText(/\d+ seats/).textContent();
    //console.log(seatsLeft); //94 seats available
    let seatsLeftInt = parseInt(seatsLeft.split(" ")[0]); //94 int
    expect(seatsLeftInt).toBe(seatsInt-1);

    /*****Go to My Bookings page & Verify the booking is refund eligible*******/
    await page.getByRole("link", {name:'My Bookings'}).first().click();
    await page.getByRole("button", {name:'View Details'}).click();
    await page.locator("button#check-refund-btn").click();
    // Verify PB appears
    await expect(page.locator("span[role='status']")).toBeVisible();
    // Verify PB disappears
    await expect(page.locator("span[role='status']")).toBeHidden();
    
    await expect(page.getByText("Eligible for refund."))
    .toHaveText("Eligible for refund.");
});

test('BookingFlow Refund Not Eligible', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    const webPage = "https://eventhub.rahulshettyacademy.com/login";
    const email = "Paul@gmail.com";
    const password = "Tube1234$";

    /*************************Sign In*********************************/
    await page.goto(webPage);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByPlaceholder("••••••").fill(password);
    await page.getByText("Sign In").nth(1).click();

    /************On Home Page, click on Book now*************************/
    await page.locator(".p-4.flex.flex-col.flex-1").filter({hasText: 'Backstreet Boys'})
    .getByRole("link",{name:'Book Now'}).click();
    /*******************************Book Event*******************************/
    await page.locator(".w-9").nth(1).click();
    await page.locator(".w-9").nth(1).click();
    await page.locator("input#customerName").fill("Paul White");
    await page.locator("input#customer-email").fill(email);
    await page.locator("input#phone").fill("438-919-2324");
    await page.getByRole("button", {name:'Confirm Booking'}).click();

    /*****Go to My Bookings page & Verify the booking is not refund eligible*******/
    await page.getByRole("link", {name:'My Bookings'}).first().click();
    await page.getByRole("button", {name:'View Details'}).nth(0).click();
    await page.locator("button#check-refund-btn").click();
    // Verify PB appears
    await expect(page.locator("span[role='status']")).toBeVisible();
    // Verify PB disappears
    await expect(page.locator("span[role='status']")).toBeHidden();
    
    await expect(page.getByText("Eligible for refund."))
    .toHaveText("Not eligible for refund.");
});