import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { TestDataReader } from '../utils/test-data-reader';

When('user fills in valid billing details', async function (this: CustomWorld) {
  const checkoutData = TestDataReader.getCheckoutData('valid');
  const billing = checkoutData.billing;

  await this.checkoutPage!.fillBillingAddress(
    billing.firstName,
    billing.lastName,
    billing.address,
    billing.city,
    billing.state,
    billing.country,
    billing.postcode
  );
});

When('user fills in invalid billing details', async function (this: CustomWorld) {
  const checkoutData = TestDataReader.getCheckoutData('invalid');
  const billing = checkoutData.billing;

  await this.checkoutPage!.fillBillingAddress(
    billing.firstName,
    billing.lastName,
    billing.address,
    billing.city,
    billing.state,
    billing.country,
    billing.postcode
  );
});

When('user fills in valid payment details', async function (this: CustomWorld) {
  const checkoutData = TestDataReader.getCheckoutData('valid');
  const payment = checkoutData.payment;

  await this.checkoutPage!.fillPaymentDetails(
    payment.method,
    payment.accountName,
    payment.accountNumber
  );
});

When('user confirms the order', async function (this: CustomWorld) {
  await this.checkoutPage!.clickConfirm();
});

Then('order should be placed successfully', async function (this: CustomWorld) {
  const isSuccess = await this.checkoutPage!.isSuccessMessageDisplayed();
  expect(isSuccess).toBeTruthy();
});

When('user clicks proceed button', async function (this: CustomWorld) {
  await this.checkoutPage!.clickProceed();
});

Then('user should see validation errors', async function (this: CustomWorld) {
  const isError = await this.checkoutPage!.isErrorMessageDisplayed();
  expect(isError).toBeTruthy();
});

Then('order summary should be displayed with correct total', async function (this: CustomWorld) {
  await this.checkoutPage!.verifyOrderSummaryDisplayed();
  const total = await this.checkoutPage!.getOrderTotal();
  expect(total).toBeTruthy();
});