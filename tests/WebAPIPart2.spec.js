const {test, expect}  = require("@playwright/test");

const email = "Paul@gmail.com";
let webContext;


test.beforeAll( async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("input#userEmail").fill(email);
    await page.locator("input#userPassword").fill("Tube1234$");
    await page.locator("input#login").click();
    await page.locator(".card-body b").first().waitFor();

    await context.storageState({path: "state.json"});
    webContext = await browser.newContext({storageState: "state.json"});
})

test('@API End to End Tests', async ()=> {
    const page = await webContext.newPage();
    
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";

    await page.goto("https://rahulshettyacademy.com/client");

    const count = await products.count();
    for(let i=0; i<count; i++){
        if(await products.nth(i).locator("b").textContent() == productName){
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("button[routerlink*='cart']").click();
    
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    const monthYear_dropdown = page.locator(".input.ddl");
    await monthYear_dropdown.first().selectOption("06");
    await monthYear_dropdown.last().selectOption("27");

    await page.locator(".field.small .input.txt").nth(0).fill("237");
    await page.locator(".row div.field input[type='text']").nth(2).fill("Paul White")
    await page.locator(".field.small .input.txt").nth(1).fill("rahulshettyacademy");
    await page.locator("button[type='submit']").click();
    await page.locator(".mt-1.mt-1.ng-star-inserted").first().waitFor();

    await page.locator("input[placeholder*='Country']").pressSequentially
    ("ind",{delay:150});

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();

    for(let i=0; i<optionsCount; i++){
         let text = await dropdown.locator("button").nth(i).textContent();
         if(text.trim() == "India"){
            await dropdown.locator("button").nth(i).click();
            break;
         }
    }
    
    expect(await page.locator(".user__name [type='text']").first()).toHaveText(email);

    await page.locator(".action__submit").click();
    
    await expect
    (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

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
