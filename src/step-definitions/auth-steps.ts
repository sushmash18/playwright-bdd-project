import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { TestDataReader } from '../utils/test-data-reader';

When('user navigates to login page', async function (this: CustomWorld) {
  await this.loginPage!.navigateToLoginPage();
});

When('user enters valid credentials', async function (this: CustomWorld) {
  const credentials = TestDataReader.getUserCredentials('valid');
  await this.loginPage!.enterEmail(credentials.email);
  await this.loginPage!.enterPassword(credentials.password);
});

When('user enters invalid credentials', async function (this: CustomWorld) {
  const credentials = TestDataReader.getUserCredentials('invalid');
  await this.loginPage!.enterEmail(credentials.email);
  await this.loginPage!.enterPassword(credentials.password);
});

When('user enters email {string} and password {string}', async function (this: CustomWorld, email: string, password: string) {
  await this.loginPage!.enterEmail(email);
  await this.loginPage!.enterPassword(password);
});

When('user clicks login button', async function (this: CustomWorld) {
  await this.loginPage!.clickLoginButton();
});

Then('user should be logged in successfully', async function (this: CustomWorld) {
  await this.loginPage!.verifyLoginSuccessful();
  const isLoggedIn = await this.loginPage!.isLoggedIn();
  expect(isLoggedIn).toBeTruthy();
});

Then('user should see an error message', async function (this: CustomWorld) {
  const isErrorDisplayed = await this.loginPage!.isErrorMessageDisplayed();
  expect(isErrorDisplayed).toBeTruthy();
});

When('user clicks logout', async function (this: CustomWorld) {
  await this.loginPage!.logout();
});

Then('user should be logged out successfully', async function (this: CustomWorld) {
  const isLoggedIn = await this.loginPage!.isLoggedIn();
  expect(isLoggedIn).toBeFalsy();
});

Given('user is logged in with valid credentials', async function (this: CustomWorld) {
  await this.loginPage!.navigateToLoginPage();
  const credentials = TestDataReader.getUserCredentials('valid');
  await this.loginPage!.login(credentials.email, credentials.password);
  await this.loginPage!.verifyLoginSuccessful();
});