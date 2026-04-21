import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  // Locators
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly productDescription: Locator;
  readonly productImage: Locator;
  readonly addToCartButton: Locator;
  readonly quantityInput: Locator;
  readonly increaseQuantityButton: Locator;
  readonly decreaseQuantityButton: Locator;
  readonly productBrand: Locator;
  readonly productCategory: Locator;
  readonly relatedProducts: Locator;
  readonly breadcrumb: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators
    this.productName = page.locator('[data-test="product-name"]');
    this.productPrice = page.locator('[data-test="product-price"]');
    this.productDescription = page.locator('[data-test="product-description"]');
    this.productImage = page.locator('[data-test="product-image"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.increaseQuantityButton = page.locator('[data-test="increase-quantity"]');
    this.decreaseQuantityButton = page.locator('[data-test="decrease-quantity"]');
    this.productBrand = page.locator('[data-test="product-brand"]');
    this.productCategory = page.locator('[data-test="product-category"]');
    this.relatedProducts = page.locator('[data-test="related-product"]');
    this.breadcrumb = page.locator('[data-test="breadcrumb"]');
    this.successMessage = page.locator('[data-test="success-message"]');
  }

  async getProductName(): Promise<string> {
    return await this.productName.textContent() || '';
  }

  async getProductPrice(): Promise<string> {
    return await this.productPrice.textContent() || '';
  }

  async getProductDescription(): Promise<string> {
    return await this.productDescription.textContent() || '';
  }

  async clickAddToCart(): Promise<void> {
    await this.addToCartButton.click();
    await this.page.waitForTimeout(1000); // Wait for cart update
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(quantity.toString());
  }

  async increaseQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.increaseQuantityButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  async decreaseQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.decreaseQuantityButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  async getQuantity(): Promise<number> {
    const value = await this.quantityInput.inputValue();
    return parseInt(value) || 1;
  }

  async verifyProductDetailsDisplayed(): Promise<void> {
    await expect(this.productName).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productImage).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
  }

  async isAddToCartButtonEnabled(): Promise<boolean> {
    return await this.addToCartButton.isEnabled();
  }

  async getRelatedProductsCount(): Promise<number> {
    return await this.relatedProducts.count();
  }

  async clickRelatedProduct(index: number = 0): Promise<void> {
    await this.relatedProducts.nth(index).click();
    await this.waitForPageLoad();
  }

  async verifySuccessMessage(): Promise<void> {
    await expect(this.successMessage).toBeVisible({ timeout: 5000 });
  }

  async isSuccessMessageDisplayed(): Promise<boolean> {
    try {
      await this.successMessage.waitFor({ state: 'visible', timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }
}