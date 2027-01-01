const playwright = require("@playwright/test");
const { POManager } = require("../../pageobjects/POManager");
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');

//Runs before every scenario, whereas, BeforeAll runs once before all the scenarios
Before(async function () {
    const browser = await playwright.chromium.launch({
        headless: false,
        args: ['--start-maximized']
    }); //will yield a browser
    const context = await browser.newContext({ viewport: null });
    this.page = await context.newPage();
    this.poManager = new POManager(this.page); //world constructor gets activated
});

BeforeStep(function () {
    // This hook will be executed before all steps in a scenario
});

AfterStep(async function ({ result }) {
    // This hook will be executed after all steps, and take a screenshot on step failure
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshot2.png' });
    }
});

After(function () {
    console.log("Test executed with cucumber successfully");
});