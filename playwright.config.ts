import { chromium, defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'

dotenv.config();
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  //fullyParallel: true,
  workers : 1,
  retries : 0,
  reporter: [
  ['html'],
  ['allure-playwright']
],

  timeout: 40000,
    expect:{
      timeout: 70000
    },

  use: {
    //base url
    baseURL: process.env.BASE_URL!,
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    headless: !!process.env.CI,
    
    //Storage State
    storageState: 'storageState/auth.json',
  },
  projects: [
    {
      name: 'chrome',
      use: { browserName : 'chromium' },
    },

  ]
});
