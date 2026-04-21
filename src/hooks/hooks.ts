import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { Logger } from '../utils/logger';
import * as fs from 'fs';
import * as path from 'path';

// Ensure directories exist
BeforeAll(async function () {
  const dirs = [
    'reports/screenshots',
    'reports/traces',
    'reports/videos',
    'reports/cucumber-report',
    'reports/allure-results'
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  Logger.info('Test execution started');
});

Before(async function (this: CustomWorld, { pickle }) {
  Logger.info(`Starting scenario: ${pickle.name}`);

  // Initialize browser and navigate to base URL
  await this.initBrowser();

  Logger.info('Browser initialized successfully');
});

After(async function (this: CustomWorld, { pickle, result }) {
  Logger.info(`Scenario: ${pickle.name} - Status: ${result?.status}`);

  // Capture screenshot on failure
  if (result?.status === Status.FAILED) {
    const screenshotName = `${pickle.name.replace(/\s+/g, '_')}_failed`;
    const screenshot = await this.captureScreenshot(screenshotName);

    if (screenshot) {
      // Attach screenshot to report
      this.attach(screenshot, 'image/png');
      Logger.error(`Screenshot captured for failed scenario: ${screenshotName}`);
    }

    // Capture page HTML on failure
    if (this.page) {
      const html = await this.page.content();
      this.attach(html, 'text/html');
    }
  }

  // Close browser
  await this.closeBrowser();

  Logger.info('Browser closed');
});

AfterAll(async function () {
  Logger.info('Test execution completed');
});