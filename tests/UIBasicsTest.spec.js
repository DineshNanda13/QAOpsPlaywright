const {test, expect} = require("@playwright/test");
const { text } = require("node:stream/consumers");

test('@Web Browser Context Playwright test', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator('input#username');
    const password = page.locator("[type='password']");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    await userName.fill("DineshNanda");
    await password.fill("learning");
    await signIn.click();

    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("");
    await password.fill("Learning@830$3mK2");
    await signIn.click();
    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());
    
    
    //await page.waitForLoadState("networkidle");
    await cardTitles.first().waitFor();
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});

test('@Web UI Controls', async ({page})=> {
    const userName = page.locator('input#username');
    const password = page.locator("[type='password']");
    const dropDown = page.locator("select.form-control");
    const signIn = page.locator("#signInBtn");
    const docLink = page.locator("[href*='documents-request']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await dropDown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("button#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    
    await page.locator("input#terms").click();
    await expect(page.locator("input#terms")).toBeChecked();
    await page.locator("input#terms").uncheck();
    expect(await page.locator("input#terms").isChecked()).toBeFalsy();
    await expect(docLink).toHaveAttribute("class","blinkingText");
    //await page.pause();
});

test('@Web Child windows handle', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const docLink = page.locator("[href*='documents-request']");
    
    //to check if any new page is in background, line 68
    const [newPage] = await Promise.all(
    [
        context.waitForEvent('page'), 
        docLink.click()
    ]);//new page is opened

    const text = await newPage.locator(".red").textContent();

    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    //console.log(domain);
    
    await page.locator("input#username").fill(domain);
    //await page.pause();
    console.log(await page.locator("input#username").inputValue());

});