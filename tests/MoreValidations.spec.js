const {test, expect}  = require("@playwright/test");

test.describe.configure({mode:'parallel'});
//for serial, interdependency b/w tests comes into play when explicitly mentioned
//tests will only run if previous tests are passed.
//once failed, it will skip the upcoming tests
test('@Web Popup Validations', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    const webPage = "https://rahulshettyacademy.com/AutomationPractice/";

    await page.goto(webPage);
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();
    // await page.goBack();
    await expect(page.locator("input#displayed-text")).toBeVisible();
    await page.locator("input#hide-textbox").click();
    await expect(page.locator("input#displayed-text")).toBeHidden();

    //page.on('dialog', dialog=>dialog.dismiss());
    page.on('dialog', dialog=>dialog.accept());
    await page.locator("input#confirmbtn").click();

    await page.locator("button#mousehover").hover();

    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*=lifetime-access]:visible").click()
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

});

test('Screenshot & Visual comparison', async ({page})=> {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("input#displayed-text")).toBeVisible();
    
    //Taking partial screenshot
    await page.locator("input#displayed-text").screenshot({path:'partialScreenshot.png'});
    
    await page.locator("input#hide-textbox").click();
    
    //Taking screenshot
    await page.screenshot({path: 'screenshot.png'});

    await expect(page.locator("input#displayed-text")).toBeHidden();

});

test('Visual', async ({page})=> {
    await page.goto("https://flightware.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
});