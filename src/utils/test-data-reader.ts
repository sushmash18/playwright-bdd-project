import * as fs from 'fs';
import * as path from 'path';

export class TestDataReader {
  private static dataDir = path.join(process.cwd(), 'test-data');

  static readJSON<T>(fileName: string): T {
    const filePath = path.join(this.dataDir, fileName);

    if (!fs.existsSync(filePath)) {
      throw new Error(`Test data file not found: ${filePath}`);
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  }

  static getUserCredentials(userType: string = 'valid'): any {
    const credentials = this.readJSON<any>('credentials.json');
    return credentials[userType];
  }

  static getProductData(productType: string = 'hammer'): any {
    const products = this.readJSON<any>('products.json');
    return products[productType];
  }

  static getCheckoutData(dataType: string = 'valid'): any {
    const checkoutData = this.readJSON<any>('checkout.json');
    return checkoutData[dataType];
  }

  static getTestData(category: string, key: string): any {
    const allData = this.readJSON<any>(`${category}.json`);
    return allData[key];
  }
}