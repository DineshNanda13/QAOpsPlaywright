const { test, expect, request } = require("@playwright/test");
const { eventsCustomTest } = require("../utilities/eventsFixtures.js")

const SIX_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
    { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

const FOUR_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};

let urlToBeListen = "https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12";

eventsCustomTest('Mocking 6 Events response Test', async ({ loginAuth }) => {

  await loginAuth.route(urlToBeListen,
    async route => {
      const actulResponse = await route.fetch();
      route.fulfill({ actulResponse, json: SIX_EVENTS_RESPONSE });
    }
  );
  await loginAuth.locator("a[id='nav-events']").click();
  await loginAuth.waitForResponse(urlToBeListen);

  //1. Get all event cards
  const eventNames = loginAuth.locator(".grid article a h3");
  const count = await eventNames.count();
  for (let i = 0; i < count; i++) {
    const name = await eventNames.nth(i).textContent();
    console.log(name);
  }
  //2. Assert first card is visible
  await expect(loginAuth.locator(".grid article").nth(0)).toBeVisible();
  //3. Assert card count equals exactly 6
  await expect(count).toBe(6);
  //4. Locate the banner and assert it is visble
  await expect(loginAuth.locator(".flex.items-start span").first()).toBeVisible();
  //5. Assert it has text 9 bookings
  await expect(loginAuth.locator(".flex.items-start span .mx-1").first())
    .toHaveText("9 bookings");
  await loginAuth.pause();

});

eventsCustomTest('Mocking 4 Events response Test', async ({ loginAuth }) => {

  await loginAuth.route(urlToBeListen,
    async route => {
      const actulResponse = await route.fetch();
      route.fulfill({ actulResponse, json: FOUR_EVENTS_RESPONSE });
    }
  );
  await loginAuth.locator("a[id='nav-events']").click();
  await loginAuth.waitForResponse(urlToBeListen);

  //1. Get all event cards
  const eventNames = loginAuth.locator(".grid article a h3");
  const count = await eventNames.count();
  for (let i = 0; i < count; i++) {
    const name = await eventNames.nth(i).textContent();
    console.log(name);
  }
  //2. Assert first card is visible
  await expect(loginAuth.locator(".grid article").nth(0)).toBeVisible();
  //3. Assert card count equals exactly 4
  await expect(count).toBe(4);

  //4. Locate the banner and assert it is not visble
  const bookingBanner = loginAuth.locator(".flex.items-start")
    .filter({ hasText: "9 bookings" });

  await expect(bookingBanner).toBeHidden();

  await loginAuth.pause();

});



