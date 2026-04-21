import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

export interface CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;

  // Page objects
  homePage?: HomePage;
  loginPage?: LoginPage;
  productPage?: ProductPage;
  cartPage?: CartPage;
  checkoutPage?: CheckoutPage;

  // Test data storage
  testData: Map<string, any>;
}

export class CustomWorldImpl extends World implements CustomWorld {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;

  // Page objects
  homePage?: HomePage;
  loginPage?: LoginPage;
  productPage?: ProductPage;
  cartPage?: CartPage;
  checkoutPage?: CheckoutPage;

  // Test data storage
  testData: Map<string, any>;

  constructor(options: IWorldOptions) {
    super(options);
    this.testData = new Map();
  }

  async initBrowser(): Promise<void> {
    const browserType = this.parameters.browser || 'chromium';
    const headless = this.parameters.headless !== false;

    switch (browserType) {
      case 'firefox':
        this.browser = await firefox.launch({ headless });
        break;
      case 'webkit':
        this.browser = await webkit.launch({ headless });
        break;
      default:
        this.browser = await chromium.launch({ headless, channel: 'chrome' });
    }

    this.context = await this.browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: process.env.VIDEO === 'true' ? { dir: 'reports/videos' } : undefined
    });

    // Enable tracing
    await this.context.tracing.start({ screenshots: true, snapshots: true });

    this.page = await this.context.newPage();

    // Initialize page objects
    this.homePage = new HomePage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.productPage = new ProductPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);

    // Navigate to base URL
    const baseURL = this.parameters.baseURL || 'https://practicesoftwaretesting.com/';
    await this.page.goto(baseURL);
  }

  async closeBrowser(): Promise<void> {
    if (this.context) {
      await this.context.tracing.stop({ path: `reports/traces/trace-${Date.now()}.zip` });
    }

    if (this.page) {
      await this.page.close();
    }

    if (this.context) {
      await this.context.close();
    }

    if (this.browser) {
      await this.browser.close();
    }
  }

  async captureScreenshot(screenshotName: string): Promise<Buffer | undefined> {
    if (this.page) {
      return await this.page.screenshot({
        path: `reports/screenshots/${screenshotName}-${Date.now()}.png`,
        fullPage: true
      });
    }
  }
}

setWorldConstructor(CustomWorldImpl);