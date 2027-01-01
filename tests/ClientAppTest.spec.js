const {test, expect} = require("@playwright/test");

test('Browser Context Playwright test2', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator('input#userEmail');
    const password = page.locator("input#userPassword");
    const logIn = page.locator("input#login");
    const productTitles = page.locator(".card-body b");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await userName.fill("Paul@gmail.com");
    await password.fill("Tube1234$");
    await logIn.click();

    //console.log(await productTitles.first().textContent());
    
    //await page.waitForLoadState("networkidle"); //CAN BE FLAKY
    await productTitles.first().waitFor();
    const allTitles = await productTitles.allTextContents();
    console.log(allTitles);

});