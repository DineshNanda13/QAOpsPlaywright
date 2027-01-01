// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({

  testDir: './tests',
  workers: 3,
  retries:1, //upon faliure, it will run the test one more time.
  timeout: 30 * 1000,
  expect: {
    timeout: 50 * 1000,
  },

  reporter: 'html',

  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'off',
        trace: 'retain-on-failure',
        //...devices['iPhone 14 Pro Max']
      },
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'on',
        trace: 'retain-on-failure',
        video: 'retain-on-failure',
        ignoreHttpsErrors: true, //handle ssl certifications window
        permissions: ['geolocation'], //allow to access location window pop up
        //viewport: {width:720,height:720}, //to check web responsiveness.
        //...devices['Galaxy S24']
        
      },
    },
  ]

});
module.exports = config

