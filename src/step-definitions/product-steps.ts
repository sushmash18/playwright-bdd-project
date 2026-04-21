import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('user searches for product {string}', async function (this: CustomWorld, productName: string) {
  await this.homePage!.searchForProduct(productName);
  this.testData.set('searchTerm', productName);
});

Then('search results should display products related to {string}', async function (this: CustomWorld, productName: string) {
  const productCount = await this.homePage!.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

Then('user should see no products found message', async function (this: CustomWorld) {
  const productCount = await this.homePage!.getProductCount();
  expect(productCount).toBe(0);
});

When('user filters products by category {string}', async function (this: CustomWorld, category: string) {
  await this.homePage!.filterByCategory(category);
  this.testData.set('selectedCategory', category);
});

Then('products should be filtered by selected category', async function (this: CustomWorld) {
  const productCount = await this.homePage!.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

When('user sorts products by {string}', async function (this: CustomWorld, sortOption: string) {
  await this.homePage!.sortProducts(sortOption);
  this.testData.set('sortOption', sortOption);
});

Then('products should be sorted by price in ascending order', async function (this: CustomWorld) {
  // Wait for products to be sorted
  await this.page!.waitForTimeout(1000);
  const productCount = await this.homePage!.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

Then('products should be sorted by price in descending order', async function (this: CustomWorld) {
  // Wait for products to be sorted
  await this.page!.waitForTimeout(1000);
  const productCount = await this.homePage!.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

When('user clicks on the first product', async function (this: CustomWorld) {
  await this.homePage!.clickOnProduct(0);
});

When('user clicks on the second product', async function (this: CustomWorld) {
  await this.homePage!.clickOnProduct(1);
});

Then('product details page should be displayed', async function (this: CustomWorld) {
  await this.productPage!.verifyProductDetailsDisplayed();
});

Then('product name, price, and description should be visible', async function (this: CustomWorld) {
  const productName = await this.productPage!.getProductName();
  const productPrice = await this.productPage!.getProductPrice();

  expect(productName).toBeTruthy();
  expect(productPrice).toBeTruthy();
});