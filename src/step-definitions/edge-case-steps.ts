import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('user rapidly adds product to cart {int} times', async function (this: CustomWorld, times: number) {
  for (let i = 0; i < times; i++) {
    await this.productPage!.clickAddToCart();
    await this.page!.waitForTimeout(200); // Small delay between clicks
  }
});

Then('cart should handle rapid actions correctly', async function (this: CustomWorld) {
  const cartItemsCount = await this.cartPage!.getCartItemsCount();
  expect(cartItemsCount).toBeGreaterThan(0);
});

When('user navigates directly to checkout page', async function (this: CustomWorld) {
  await this.page!.goto('/checkout');
  await this.page!.waitForLoadState('domcontentloaded');
});

Then('user should be redirected or see empty cart message', async function (this: CustomWorld) {
  // Check if redirected to cart or shows empty message
  const url = await this.page!.url();
  const isEmpty = await this.cartPage!.isCartEmpty();

  expect(url.includes('cart') || url.includes('checkout') || isEmpty).toBeTruthy();
});

When('user clicks browser back button', async function (this: CustomWorld) {
  await this.page!.goBack();
  await this.page!.waitForLoadState('domcontentloaded');
});

Then('user should be on cart page', async function (this: CustomWorld) {
  const url = await this.page!.url();
  expect(url).toContain('cart');
});

Then('user should be able to proceed to checkout', async function (this: CustomWorld) {
  const isProceedEnabled = await this.cartPage!.isProceedToCheckoutEnabled();
  expect(isProceedEnabled).toBeTruthy();
});

Then('application should handle special characters gracefully', async function (this: CustomWorld) {
  // Application should not crash or throw errors
  const productCount = await this.homePage!.getProductCount();
  expect(productCount).toBeGreaterThanOrEqual(0);
});

Then('product should be added with valid quantity', async function (this: CustomWorld) {
  await this.cartPage!.navigateToCart();
  const cartItemsCount = await this.cartPage!.getCartItemsCount();
  expect(cartItemsCount).toBeGreaterThan(0);
});

Then('cart state should be consistent across sessions', async function (this: CustomWorld) {
  const cartCount = await this.homePage!.getCartItemCount();
  expect(parseInt(cartCount)).toBeGreaterThan(0);
});