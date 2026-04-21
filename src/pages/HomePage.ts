import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Locators
  readonly logo: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly signInLink: Locator;
  readonly cartIcon: Locator;
  readonly contactLink: Locator;
  readonly categoryFilters: Locator;
  readonly sortDropdown: Locator;
  readonly productCards: Locator;
  readonly navMenu: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators
    this.logo = page.locator('[data-test="nav-logo"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.signInLink = page.locator('[data-test="nav-sign-in"]');
    this.cartIcon = page.locator('[data-test="nav-cart"]');
    this.contactLink = page.locator('[data-test="nav-contact"]');
    this.categoryFilters = page.locator('[data-test="category"]');
    this.sortDropdown = page.locator('[data-test="sort"]');
    this.productCards = page.locator('[data-test="product-card"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
  }

  async navigateToHomePage(): Promise<void> {
    await this.page.goto('/');
    await this.waitForPageLoad();
  }

  async clickSignIn(): Promise<void> {
    await this.signInLink.click();
  }

  async searchForProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.waitForPageLoad();
  }

  async filterByCategory(category: string): Promise<void> {
    await this.page.locator(`[data-test="category"][value="${category}"]`).click();
    await this.waitForPageLoad();
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
    await this.waitForPageLoad();
  }

  async clickOnProduct(index: number = 0): Promise<void> {
    await this.productCards.nth(index).click();
    await this.waitForPageLoad();
  }

  async getProductCount(): Promise<number> {
    await this.page.waitForTimeout(1000); // Wait for products to load
    return await this.productCards.count();
  }

  async clickCart(): Promise<void> {
    await this.cartIcon.click();
    await this.waitForPageLoad();
  }

  async verifyHomePageLoaded(): Promise<void> {
    await expect(this.logo).toBeVisible();
    await expect(this.searchInput).toBeVisible();
  }

  async getCartItemCount(): Promise<string> {
    const cartBadge = this.page.locator('[data-test="cart-quantity"]');
    if (await cartBadge.isVisible()) {
      return await cartBadge.textContent() || '0';
    }
    return '0';
  }

  async isProductDisplayed(productName: string): Promise<boolean> {
    const product = this.page.locator(`[data-test="product-name"]:has-text("${productName}")`);
    return await product.isVisible();
  }
}