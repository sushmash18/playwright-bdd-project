import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('user is on the homepage', async function (this: CustomWorld) {
  await this.homePage!.navigateToHomePage();
  await this.homePage!.verifyHomePageLoaded();
});

When('user navigates back to homepage', async function (this: CustomWorld) {
  await this.homePage!.navigateToHomePage();
});

When('user waits for {int} seconds', async function (this: CustomWorld, seconds: number) {
  await this.page!.waitForTimeout(seconds * 1000);
});

Then('page title should be {string}', async function (this: CustomWorld, expectedTitle: string) {
  const actualTitle = await this.page!.title();
  expect(actualTitle).toContain(expectedTitle);
});

Then('current URL should contain {string}', async function (this: CustomWorld, urlPart: string) {
  const currentUrl = await this.page!.url();
  expect(currentUrl).toContain(urlPart);
});

When('user refreshes the page', async function (this: CustomWorld) {
  await this.page!.reload();
  await this.page!.waitForLoadState('domcontentloaded');
});

Then('page should load successfully', async function (this: CustomWorld) {
  await this.page!.waitForLoadState('load');
  await this.page!.waitForLoadState('domcontentloaded');
  const url = await this.page!.url();
  expect(url).toBeTruthy();
});