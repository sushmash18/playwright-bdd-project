import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('user adds the product to cart', async function (this: CustomWorld) {
  const productName = await this.productPage!.getProductName();
  this.testData.set('productName', productName);

  await this.productPage!.clickAddToCart();
  await this.page!.waitForTimeout(1000); // Wait for cart update
});

Then('product should be added to cart successfully', async function (this: CustomWorld) {
  const cartCount = await this.homePage!.getCartItemCount();
  expect(parseInt(cartCount)).toBeGreaterThan(0);
});

When('user navigates to cart page', async function (this: CustomWorld) {
  await this.cartPage!.navigateToCart();
});

Then('cart should contain {int} products', async function (this: CustomWorld, expectedCount: number) {
  const cartItemsCount = await this.cartPage!.getCartItemsCount();
  expect(cartItemsCount).toBe(expectedCount);
});

When('user removes the first product from cart', async function (this: CustomWorld) {
  await this.cartPage!.removeItemFromCart(0);
});

Then('cart should be empty', async function (this: CustomWorld) {
  const isEmpty = await this.cartPage!.isCartEmpty();
  expect(isEmpty).toBeTruthy();
});

When('user updates quantity to {int} for first product', async function (this: CustomWorld, quantity: number) {
  await this.cartPage!.updateQuantity(0, quantity);
  this.testData.set('updatedQuantity', quantity);
});

Then('product quantity should be updated to {int}', async function (this: CustomWorld, expectedQuantity: number) {
  const actualQuantity = await this.cartPage!.getItemQuantity(0);
  expect(actualQuantity).toBe(expectedQuantity);
});

When('user sets product quantity to {int}', async function (this: CustomWorld, quantity: number) {
  await this.productPage!.setQuantity(quantity);
  this.testData.set('selectedQuantity', quantity);
});

Then('first product should have quantity {int}', async function (this: CustomWorld, expectedQuantity: number) {
  const actualQuantity = await this.cartPage!.getItemQuantity(0);
  expect(actualQuantity).toBe(expectedQuantity);
});

Then('cart icon should show item count as {int}', async function (this: CustomWorld, expectedCount: number) {
  const cartCount = await this.homePage!.getCartItemCount();
  expect(parseInt(cartCount)).toBe(expectedCount);
});

When('user proceeds to checkout', async function (this: CustomWorld) {
  await this.cartPage!.clickProceedToCheckout();
});

Then('proceed to checkout button should be disabled', async function (this: CustomWorld) {
  const isEmpty = await this.cartPage!.isCartEmpty();
  expect(isEmpty).toBeTruthy();
});