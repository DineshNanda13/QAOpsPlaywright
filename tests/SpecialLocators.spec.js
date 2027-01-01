const {test, expect}  = require("@playwright/test");

test('Playwright Special locators', async ({browser})=> {
     const context = await browser.newContext();
     const page = await context.newPage();

     await page.goto("https://rahulshettyacademy.com/angularpractice/");

     await page.getByLabel("Check me out if you Love IceCreams!").check();
     await page.getByLabel("Employed").click();
     await page.getByLabel("Gender").selectOption("Female");
     await page.getByPlaceholder("Password").fill("abc123");
     await page.getByRole("button", {name: 'Submit'}).click();
     
     const bool = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
     
     //5 seconds default wait for expect assertions, we can override the timeout at step level
     await expect(page.getByText("Success! The Form has been submitted successfully!."))
     .toBeVisible({ timeout: 10_000 });
     
     expect(bool).toBeTruthy();
     console.log(bool);
     
     await page.getByRole("link", {name: 'Shop'}).click();

     await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
     //await page.pause();
});

test('Test level timeouts', async ({browser})=> {
     test.timeout(60000); //test level
     const slowExpect = expect.configure({timeout: 9000}); //test level
     const context = await browser.newContext();
     const page = await context.newPage();
     page.setDefaultTimeout(9000); //for actions timeout, test level

     await page.goto("https://rahulshettyacademy.com/angularpractice/"); //navigation

     await page.getByLabel("Check me out if you Love IceCreams!").check();
     await page.getByLabel("Employed").click();
     await page.getByLabel("Gender").selectOption("Female");
     await page.getByPlaceholder("Password").fill("abc123");
     await page.getByRole("button", {name: 'Submit'}).click();
     
     const bool = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
     
     //5 seconds default wait for expect assertions, we can override the timeout at step level
     await expect(page.getByText("Success! The Form has been submitted successfully!."))
     .toBeVisible();
     
     expect(bool).toBeTruthy();
     console.log(bool);
     
     await page.getByRole("link", {name: 'Shop'}).click({timeout:15000});
     await slowExpect(page.locator("my-4").first()).toHaveText("Shop");

     await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
     //await page.pause();
});