import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Locators
  readonly cartItems: Locator;
  readonly cartItemName: Locator;
  readonly cartItemPrice: Locator;
  readonly cartItemQuantity: Locator;
  readonly removeButton: Locator;
  readonly quantityInput: Locator;
  readonly updateButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly subtotal: Locator;
  readonly total: Locator;
  readonly clearCartButton: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators
    this.cartItems = page.locator('[data-test="cart-item"]');
    this.cartItemName = page.locator('[data-test="cart-product-name"]');
    this.cartItemPrice = page.locator('[data-test="cart-product-price"]');
    this.cartItemQuantity = page.locator('[data-test="cart-quantity"]');
    this.removeButton = page.locator('[data-test="cart-delete"]');
    this.quantityInput = page.locator('[data-test="cart-quantity-input"]');
    this.updateButton = page.locator('[data-test="cart-update"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.proceedToCheckoutButton = page.locator('[data-test="proceed-to-checkout"]');
    this.emptyCartMessage = page.locator('[data-test="empty-cart"]');
    this.subtotal = page.locator('[data-test="cart-subtotal"]');
    this.total = page.locator('[data-test="cart-total"]');
    this.clearCartButton = page.locator('[data-test="clear-cart"]');
  }

  async navigateToCart(): Promise<void> {
    await this.page.goto('/cart');
    await this.waitForPageLoad();
  }

  async getCartItemsCount(): Promise<number> {
    try {
      await this.cartItems.first().waitFor({ state: 'visible', timeout: 5000 });
      return await this.cartItems.count();
    } catch {
      return 0;
    }
  }

  async removeItemFromCart(index: number = 0): Promise<void> {
    await this.removeButton.nth(index).click();
    await this.page.waitForTimeout(1000); // Wait for cart update
  }

  async updateQuantity(index: number, quantity: number): Promise<void> {
    await this.quantityInput.nth(index).fill(quantity.toString());
    await this.updateButton.nth(index).click();
    await this.page.waitForTimeout(1000); // Wait for cart update
  }

  async getItemQuantity(index: number = 0): Promise<number> {
    const value = await this.quantityInput.nth(index).inputValue();
    return parseInt(value) || 0;
  }

  async getItemName(index: number = 0): Promise<string> {
    return await this.cartItemName.nth(index).textContent() || '';
  }

  async getItemPrice(index: number = 0): Promise<string> {
    return await this.cartItemPrice.nth(index).textContent() || '';
  }

  async clickContinueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
    await this.waitForPageLoad();
  }

  async clickProceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
    await this.waitForPageLoad();
  }

  async isCartEmpty(): Promise<boolean> {
    try {
      await this.emptyCartMessage.waitFor({ state: 'visible', timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  async verifyCartIsEmpty(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible();
  }

  async getSubtotal(): Promise<string> {
    return await this.subtotal.textContent() || '';
  }

  async getTotal(): Promise<string> {
    return await this.total.textContent() || '';
  }

  async clearCart(): Promise<void> {
    const itemCount = await this.getCartItemsCount();
    for (let i = 0; i < itemCount; i++) {
      await this.removeItemFromCart(0); // Always remove first item
      await this.page.waitForTimeout(500);
    }
  }

  async verifyProductInCart(productName: string): Promise<void> {
    const product = this.page.locator(`[data-test="cart-product-name"]:has-text("${productName}")`);
    await expect(product).toBeVisible();
  }

  async isProductInCart(productName: string): Promise<boolean> {
    const product = this.page.locator(`[data-test="cart-product-name"]:has-text("${productName}")`);
    return await product.isVisible();
  }

  async isProceedToCheckoutEnabled(): Promise<boolean> {
    return await this.proceedToCheckoutButton.isEnabled();
  }
}