const {test, expect}  = require("@playwright/test");

test('BookingFlow Refund Eligible', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    const webPage = "https://eventhub.rahulshettyacademy.com/login";
    const email = "JennyFox@gmail.com";
    const password = "Fibe1234$";
    let seats = "525";
    let seatsInt = parseInt(seats);
    //Backstreet Boys
    //const imageURL = "https://s.hdnux.com/photos/27/23/65/6110531/4/1200x0.jpg";
    /*Pitbull
    const imageURL = "https://commons.wikimedia.org/wiki/Special:FilePath/Pitbull%2C%202012.jpg";*/
    /* Salsa Socials
    const imageURL = "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800";*/
    /* Taylor Swift */
    const imageURL = "https://upload.wikimedia.org/wikipedia/commons/b/b0/Taylor_Swift_Eras_Tour_-_Arlington%2C_TX_-_Midnights_act_1.jpg";
    /*************************Sign In*********************************/
    await page.goto(webPage);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByPlaceholder("••••••").fill(password);
    await page.getByText("Sign In").nth(1).click();
    
    /************Click Manage booking under Admin******************************/
    await page.getByText("Admin").click();
    await page.locator("a[href*='admin']").nth(0).click();

    /************Fill the form for New Event**********************************/
    await page.locator("input#event-title-input").fill("Taylor Swift");
    await page.getByPlaceholder("Describe the event…").fill("Concert");
    await page.getByLabel("category").selectOption("Concert");
    await page.getByLabel("city").fill("Mumbai");
    await page.getByLabel("venue").fill("Wankhede Stadium");
    await page.getByRole('textbox', { name: 'Event Date & Time*' })
    .fill('2027-02-27T20:00');
    await page.locator("input[id='price-($)']").fill("8000");
    await page.locator("input[id='total-seats']").fill(seats);
    await page.locator("input[id='image-url-(optional)']").fill(imageURL);
    await page.getByRole("button", {name: '+ Add Event'}).click();
    
    // /************Go to Events page & click on Book now*************************/
    // await page.locator("a[id='nav-events']").click();
    // await page.locator(".p-4.flex.flex-col.flex-1").filter({hasText: 'Backstreet Boys'})
    // .getByRole("link",{name:'Book Now'}).click();

    // /*******************************Book Event*******************************/
    // await page.locator("input#customerName").fill("Paul White");
    // await page.locator("input#customer-email").fill(email);
    // await page.locator("input#phone").fill("438-919-2324");
    // await page.getByRole("button", {name:'Confirm Booking'}).click();

    // /*************Go to Home & Verify the booking*******************************/
    // await page.getByRole("link",{name:'Home'}).click();
    // let seatsLeft = await page.locator(".p-4.flex.flex-col.flex-1")
    // .filter({hasText:'Backstreet Boys'})
    // .getByText(/\d+ seats/).textContent();
    // //console.log(seatsLeft); //94 seats available
    // let seatsLeftInt = parseInt(seatsLeft.split(" ")[0]); //94 int
    // expect(seatsLeftInt).toBe(seatsInt-1);

    // /*****Go to My Bookings page & Verify the booking is refund eligible*******/
    // await page.getByRole("link", {name:'My Bookings'}).first().click();
    // await page.getByRole("button", {name:'View Details'}).click();
    // await page.locator("button#check-refund-btn").click();
    // // Verify PB appears
    // await expect(page.locator("span[role='status']")).toBeVisible();
    // // Verify PB disappears
    // await expect(page.locator("span[role='status']")).toBeHidden();
    
    // await expect(page.getByText("Eligible for refund."))
    // .toHaveText("Eligible for refund.");
});
