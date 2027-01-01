const {test, expect}  = require("@playwright/test");

test('End to End Tests Other way', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const email = "Paul@gmail.com";
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Tube1234$");
    await page.getByRole("button",{name: 'Login'}).click();
    
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({hasText: 'ZARA COAT 3'})
    .getByRole("button",{name:'Add To Cart'}).click();
    await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();
    await page.getByRole("button",{name: 'Checkout'}).click();

    const monthYear_dropdown = page.locator(".input.ddl");
    await monthYear_dropdown.first().selectOption("06");
    await monthYear_dropdown.last().selectOption("27");
    await page.locator(".field.small .input.txt").nth(0).fill("237");
    await page.locator(".row div.field input[type='text']").nth(2).fill("Paul White")
    await page.locator(".field.small .input.txt").nth(1).fill("rahulshettyacademy");
    await page.locator("button[type='submit']").click();
    await page.locator(".mt-1.mt-1.ng-star-inserted").first().waitFor();

    await page.getByPlaceholder("Select Country").pressSequentially
    ("ind",{delay:150});
    await page.getByRole("button",{name: 'India'}).nth(1).click();
    
    expect(await page.locator(".user__name [type='text']").first()).toHaveText(email);

    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

    //Assignment
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);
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
    expect(orderID.includes(orderIDSummary)).toBeTruthy();
});
