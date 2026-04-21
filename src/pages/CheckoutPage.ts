import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  // Locators - Billing Address
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly countrySelect: Locator;
  readonly postcodeInput: Locator;

  // Payment
  readonly paymentMethodSelect: Locator;
  readonly accountNameInput: Locator;
  readonly accountNumberInput: Locator;

  // Buttons
  readonly proceedButton: Locator;
  readonly confirmButton: Locator;
  readonly backButton: Locator;

  // Order Summary
  readonly orderSummary: Locator;
  readonly orderTotal: Locator;
  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators - Billing Address
    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.addressInput = page.locator('[data-test="address"]');
    this.cityInput = page.locator('[data-test="city"]');
    this.stateInput = page.locator('[data-test="state"]');
    this.countrySelect = page.locator('[data-test="country"]');
    this.postcodeInput = page.locator('[data-test="postcode"]');

    // Payment
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.accountNameInput = page.locator('[data-test="account-name"]');
    this.accountNumberInput = page.locator('[data-test="account-number"]');

    // Buttons
    this.proceedButton = page.locator('[data-test="proceed-1"]');
    this.confirmButton = page.locator('[data-test="finish"]');
    this.backButton = page.locator('[data-test="back"]');

    // Order Summary
    this.orderSummary = page.locator('[data-test="order-summary"]');
    this.orderTotal = page.locator('[data-test="order-total"]');
    this.successMessage = page.locator('[data-test="success-message"]');
    this.errorMessage = page.locator('[data-test="error-message"]');
  }

  async fillBillingAddress(
    firstName: string,
    lastName: string,
    address: string,
    city: string,
    state: string,
    country: string,
    postcode: string
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.stateInput.fill(state);
    await this.countrySelect.selectOption(country);
    await this.postcodeInput.fill(postcode);
  }

  async fillPaymentDetails(
    paymentMethod: string,
    accountName: string,
    accountNumber: string
  ): Promise<void> {
    await this.paymentMethodSelect.selectOption(paymentMethod);
    await this.accountNameInput.fill(accountName);
    await this.accountNumberInput.fill(accountNumber);
  }

  async clickProceed(): Promise<void> {
    await this.proceedButton.click();
    await this.waitForPageLoad();
  }

  async clickConfirm(): Promise<void> {
    await this.confirmButton.click();
    await this.waitForPageLoad();
  }

  async clickBack(): Promise<void> {
    await this.backButton.click();
    await this.waitForPageLoad();
  }

  async completeCheckout(
    billingDetails: any,
    paymentDetails: any
  ): Promise<void> {
    await this.fillBillingAddress(
      billingDetails.firstName,
      billingDetails.lastName,
      billingDetails.address,
      billingDetails.city,
      billingDetails.state,
      billingDetails.country,
      billingDetails.postcode
    );

    await this.clickProceed();

    await this.fillPaymentDetails(
      paymentDetails.method,
      paymentDetails.accountName,
      paymentDetails.accountNumber
    );

    await this.clickConfirm();
  }

  async isSuccessMessageDisplayed(): Promise<boolean> {
    try {
      await this.successMessage.waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  async isErrorMessageDisplayed(): Promise<boolean> {
    try {
      await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  async getOrderTotal(): Promise<string> {
    return await this.orderTotal.textContent() || '';
  }

  async verifyCheckoutPageLoaded(): Promise<void> {
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
  }

  async verifyOrderSummaryDisplayed(): Promise<void> {
    await expect(this.orderSummary).toBeVisible();
  }
}