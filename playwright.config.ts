import { defineConfig, devices } from '@playwright/test';
import ENV from './utilities/env';
import * as dotenv from 'dotenv';
import path from 'path';

const envFile = process.env.test_env
  ? path.resolve(__dirname, `./envs/.env.${process.env.test_env}`)
  : path.resolve(__dirname, './envs/.env.sydSandbox');

dotenv.config({ path: envFile });
console.log(`✅ Loaded environment: ${envFile}`);
console.log("Azure Token loaded:", !!process.env.AZURE_TOKEN);


/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  
  testDir: './tests',
 
  fullyParallel: false,
 
  forbidOnly: !!process.env.CI,
 
  retries: process.env.CI ? 2 : 0,

  expect: {timeout: 10 * 1000},
    
  timeout: 200000,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: [['html', { open: 'never' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    headless:false,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  globalSetup:"utilities/globalSetup.ts",

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },

  reporter: [
    ['list'], // shows test output in console
    [
      '@alex_neo/playwright-azure-reporter',
      {
        orgUrl: 'https://dev.azure.com/optimo-v4', // 👈 e.g. https://dev.azure.com/yourcompany
        projectName: 'OPTIMO',              // 👈 e.g. SpaceBookingSystem
        planId: 297411,                   // 👈 from Azure Test Plans
        suiteId: 297491,                 // 👈 from Azure Test Suites
        //authType: 'pat',                               // using PAT for authentication
        token: process.env.AZURE_TOKEN,                // read PAT from environment variable
        uploadAttachments: true,                       // optional, uploads screenshots if you like
        logging: true,
      },
    ],
  ],
});
