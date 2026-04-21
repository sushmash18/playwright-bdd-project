import { Page } from '@playwright/test';

export class WaitHelper {
  static async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout });
  }

  static async waitForDOMContentLoaded(page: Page, timeout: number = 30000): Promise<void> {
    await page.waitForLoadState('domcontentloaded', { timeout });
  }

  static async waitForPageLoad(page: Page): Promise<void> {
    await page.waitForLoadState('load');
    await page.waitForLoadState('domcontentloaded');
  }

  static async customWait(milliseconds: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }
}