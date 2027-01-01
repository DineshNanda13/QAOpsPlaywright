const { test, expect, request } = require("@playwright/test");
const { eventsCustomTest } = require("../utilities/eventsFixtures.js")

eventsCustomTest('Bypass login & Create event', async ({ loginAuth, createEvent}) => {
    
    await loginAuth.locator(".grid article").first().waitFor();
    const eventNames = await loginAuth.locator(".grid article a h3").allTextContents();
    expect(eventNames).toContain(createEvent);
    await loginAuth.pause();
});