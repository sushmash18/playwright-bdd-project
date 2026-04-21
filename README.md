# 🎭 Playwright + Cucumber E2E Test Automation Framework

[![CI Status](https://img.shields.io/badge/CI-GitHub%20Actions-blue)](https://github.com/actions)
[![Playwright](https://img.shields.io/badge/Playwright-1.42.1-green)](https://playwright.dev/)
[![Cucumber](https://img.shields.io/badge/Cucumber-10.3.1-brightgreen)](https://cucumber.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A **production-ready**, **enterprise-grade** End-to-End (E2E) test automation framework built with **Playwright** and **Cucumber (BDD)** for testing [Practice Software Testing](https://practicesoftwaretesting.com/).

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running Tests](#-running-tests)
- [CI/CD with GitHub Actions](#-cicd-with-github-actions)
- [Test Reports](#-test-reports)
- [Test Coverage](#-test-coverage)
- [Best Practices](#-best-practices)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## ✨ Features

- 🎭 **Playwright** - Modern, reliable, and fast browser automation
- 🥒 **Cucumber BDD** - Behavior-driven development with Gherkin syntax
- 📦 **TypeScript** - Type-safe code with IntelliSense support
- 🎨 **Page Object Model** - Clean, maintainable, and reusable page classes
- 🔄 **Parallel Execution** - Run tests concurrently for faster feedback
- 📊 **Multiple Reports** - Cucumber HTML + Allure reporting
- 🎯 **Test Tagging** - Run specific test suites with tags (@smoke, @regression)
- 🌐 **Multi-Browser** - Test on Chromium, Firefox, and WebKit
- 📸 **Screenshots & Videos** - Automatic capture on test failure
- 🔍 **Traces** - Debug failed tests with Playwright traces
- 🪝 **Hooks** - Setup and teardown with Before/After hooks
- 📝 **Comprehensive Logging** - Detailed execution logs
- 🎪 **Test Data Management** - JSON-based test data
- ⚡ **Fast & Reliable** - No flaky tests with auto-waiting
- 🚀 **CI/CD Ready** - GitHub Actions workflows included
- 🤖 **Automated Testing** - Smoke tests, nightly runs, PR checks
- 📊 **GitHub Pages** - Allure reports published automatically

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **TypeScript** | Programming language |
| **Playwright** | Browser automation |
| **Cucumber** | BDD framework |
| **Node.js** | Runtime environment |
| **npm** | Package manager |
| **Allure** | Advanced reporting |
| **cucumber-html-reporter** | HTML reporting |

---

## 📁 Project Structure

```
.
├── package.json                    # Project dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── playwright.config.ts            # Playwright configuration
├── cucumber.js                     # Cucumber configuration
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── README.md                       # Project documentation
│
├── src/
│   ├── pages/                      # Page Object Model classes
│   │   ├── BasePage.ts            # Base page with common methods
│   │   ├── HomePage.ts            # Home page object
│   │   ├── LoginPage.ts           # Login page object
│   │   ├── ProductPage.ts         # Product details page object
│   │   ├── CartPage.ts            # Shopping cart page object
│   │   └── CheckoutPage.ts        # Checkout page object
│   │
│   ├── step-definitions/           # Cucumber step implementations
│   │   ├── auth-steps.ts          # Authentication steps
│   │   ├── product-steps.ts       # Product-related steps
│   │   ├── cart-steps.ts          # Cart management steps
│   │   ├── checkout-steps.ts      # Checkout process steps
│   │   ├── edge-case-steps.ts     # Edge case scenarios
│   │   └── common-steps.ts        # Reusable common steps
│   │
│   ├── hooks/                      # Test lifecycle hooks
│   │   └── hooks.ts               # Before/After hooks
│   │
│   ├── support/                    # Support files
│   │   └── world.ts               # Custom World context
│   │
│   └── utils/                      # Utility modules
│       ├── logger.ts              # Logging utility
│       ├── report-generator.ts    # Report generation
│       ├── test-data-reader.ts    # Test data reader
│       └── wait-helper.ts         # Wait utilities
│
├── features/                       # Gherkin feature files
│   ├── auth/
│   │   └── login.feature          # Authentication scenarios
│   ├── product/
│   │   └── product-search.feature # Product search scenarios
│   ├── cart/
│   │   └── shopping-cart.feature  # Cart management scenarios
│   ├── checkout/
│   │   └── checkout.feature       # Checkout scenarios
│   └── edgeCases/
│       └── edge-cases.feature     # Edge case scenarios
│
├── test-data/                      # Test data files
│   ├── credentials.json           # User credentials
│   ├── products.json              # Product data
│   └── checkout.json              # Checkout data
│
└── reports/                        # Generated reports
    ├── cucumber-report/           # Cucumber HTML reports
    ├── allure-results/            # Allure results
    ├── screenshots/               # Failure screenshots
    ├── videos/                    # Test execution videos
    └── traces/                    # Playwright traces
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

Verify installations:

```bash
node --version   # Should show v18.x or higher
npm --version    # Should show v9.x or higher
git --version    # Should show git version
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Playwright-project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npm run playwright:install
```

Or manually:

```bash
npx playwright install
```

### 4. Configure Environment (Optional)

```bash
cp .env.example .env
# Edit .env file with your configuration
```

---

## ⚙️ Configuration

### Playwright Configuration

Edit `playwright.config.ts` to customize:

- Base URL
- Browser options (headless mode, viewport size)
- Timeouts
- Screenshot and video settings
- Trace collection

### Cucumber Configuration

Edit `cucumber.js` to customize:

- Feature file paths
- Step definitions paths
- Parallel execution workers
- Report formats
- Tags

### Environment Variables

Create a `.env` file (copy from `.env.example`):

```env
BASE_URL=https://practicesoftwaretesting.com/
BROWSER=chromium
HEADLESS=false
PARALLEL_WORKERS=3
```

---

## 🎯 Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Tags

```bash
# Run smoke tests only
npm run test:smoke

# Run regression tests only
npm run test:regression
```

### Run with Specific Browser

```bash
# Run on Chromium
BROWSER=chromium npm test

# Run on Firefox
BROWSER=firefox npm test

# Run on WebKit (Safari)
BROWSER=webkit npm test
```

### Run in Headless Mode

```bash
HEADLESS=true npm test
```

### Run in Headed Mode (see browser)

```bash
HEADLESS=false npm test
```

### Run with Parallel Execution

```bash
npm run test:parallel
```

### Run Specific Feature File

```bash
npx cucumber-js features/auth/login.feature
```

### Run Specific Scenario

```bash
npx cucumber-js features/auth/login.feature:7
```

---

## 🚀 CI/CD with GitHub Actions

This framework includes **5 pre-configured GitHub Actions workflows** for automated testing.

### Available Workflows

| Workflow | Trigger | Purpose | Duration |
|----------|---------|---------|----------|
| **CI Pipeline** | Push/PR | Full E2E tests on all browsers | 8-12 min |
| **Smoke Tests** | Push/PR/Schedule | Quick critical path validation | 2-3 min |
| **Nightly Regression** | Scheduled (2 AM) | Comprehensive overnight testing | 15-20 min |
| **PR Quality Checks** | Pull Requests | Code quality & validation | 3-4 min |
| **Manual Execution** | Manual | On-demand custom test runs | Varies |

### Quick Setup

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Enable GitHub Pages (for Allure reports):**
   - Go to **Settings** → **Pages**
   - Source: **Deploy from a branch**
   - Branch: **gh-pages**
   - Save

3. **View Your Allure Report:**
   ```
   https://<username>.github.io/<repository-name>/
   ```

### Workflow Features

✅ **Automatic test execution** on push/PR
✅ **Multi-browser testing** (Chromium, Firefox, WebKit)
✅ **Parallel execution** for faster results
✅ **Artifact uploads** (reports, screenshots, videos, traces)
✅ **Allure report publishing** to GitHub Pages
✅ **Scheduled runs** for continuous monitoring
✅ **PR quality gates** before merge
✅ **Manual triggers** for on-demand testing

### Running Tests in GitHub Actions

**Automatic (on push):**
```bash
git push origin main  # Triggers CI pipeline
```

**Manual Run:**
1. Go to **Actions** tab in your repository
2. Select **Manual Test Execution**
3. Click **Run workflow**
4. Configure options:
   - Browser: chromium/firefox/webkit
   - Test Suite: smoke/regression/all
   - Headless: true/false
   - Parallel Workers: 1-5
5. Click **Run workflow**

### Viewing CI Results

**In GitHub:**
1. Go to **Actions** tab
2. Click on workflow run
3. View test results and logs
4. Download artifacts (reports, screenshots, videos)

**Allure Report:**
Visit `https://<username>.github.io/<repository-name>/` after workflow completes.

### Detailed Documentation

For complete GitHub Actions documentation, see:
- [GitHub Actions Guide](.github/GITHUB_ACTIONS.md) - Comprehensive CI/CD documentation
- [Workflow Customization](.github/GITHUB_ACTIONS.md#workflow-customization)
- [Troubleshooting CI](.github/GITHUB_ACTIONS.md#troubleshooting)

---

## 📊 Test Reports

### Generate Cucumber HTML Report

After test execution, generate the report:

```bash
npm run report
```

The report will be automatically opened in your default browser.

**Report Location:** `reports/cucumber-report/cucumber-html-report.html`

### Generate Allure Report

```bash
# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open
```

Or serve directly:

```bash
npm run allure:serve
```

**Report Location:** `reports/allure-report/index.html`

### View Screenshots

Failed test screenshots are saved in:

```
reports/screenshots/
```

### View Videos

Test execution videos (if enabled) are saved in:

```
reports/videos/
```

### View Traces

Playwright traces for debugging are saved in:

```
reports/traces/
```

To view a trace:

```bash
npx playwright show-trace reports/traces/trace-<timestamp>.zip
```

---

## 🧪 Test Coverage

### Authentication Module

- ✅ Successful login with valid credentials
- ✅ Login with invalid credentials
- ✅ Login with invalid email format
- ✅ Login with empty password
- ✅ Successful logout

### Product Module

- ✅ Search for products
- ✅ Search with no results
- ✅ Filter products by category
- ✅ Sort products by price (ascending/descending)
- ✅ View product details

### Shopping Cart Module

- ✅ Add single product to cart
- ✅ Add multiple products to cart
- ✅ Remove product from cart
- ✅ Update product quantity
- ✅ Add product with custom quantity
- ✅ Verify cart icon count

### Checkout Module

- ✅ Successful checkout with valid details
- ✅ Checkout with empty cart
- ✅ Checkout with invalid details
- ✅ Verify order summary

### Edge Cases

- ✅ Add to cart without login
- ✅ Rapid add/remove actions
- ✅ Navigate to checkout without items
- ✅ Browser back button during checkout
- ✅ Special characters in search
- ✅ Maximum quantity limits
- ✅ Cart consistency across sessions

---

## 🎨 Writing New Tests

### 1. Create a Feature File

Create a new `.feature` file in the `features/` directory:

```gherkin
# features/example/example.feature
@example
Feature: Example Feature
  As a user
  I want to test something
  So that I can verify functionality

  @smoke
  Scenario: Example scenario
    Given user is on the homepage
    When user performs an action
    Then expected result should be visible
```

### 2. Implement Step Definitions

Create corresponding step definitions in `src/step-definitions/`:

```typescript
// src/step-definitions/example-steps.ts
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('user performs an action', async function (this: CustomWorld) {
  // Implementation
});

Then('expected result should be visible', async function (this: CustomWorld) {
  // Assertions
});
```

### 3. Create Page Objects (if needed)

Add new page objects in `src/pages/`:

```typescript
// src/pages/ExamplePage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ExamplePage extends BasePage {
  readonly exampleLocator: Locator;

  constructor(page: Page) {
    super(page);
    this.exampleLocator = page.locator('[data-test="example"]');
  }

  async performAction(): Promise<void> {
    await this.exampleLocator.click();
  }
}
```

---

## 📝 Best Practices

### Locator Strategy

1. **Prefer test IDs**: Use `data-test` attributes
   ```typescript
   page.locator('[data-test="button-submit"]')
   ```

2. **Use semantic locators**: Role-based locators
   ```typescript
   page.getByRole('button', { name: 'Submit' })
   page.getByText('Welcome')
   ```

3. **Avoid CSS selectors**: They're fragile
   ```typescript
   // ❌ Avoid
   page.locator('.btn.btn-primary')

   // ✅ Prefer
   page.getByRole('button', { name: 'Submit' })
   ```

### Async/Await

Always use `async/await` for Playwright actions:

```typescript
// ✅ Correct
await page.click('[data-test="button"]');

// ❌ Incorrect
page.click('[data-test="button"]');
```

### Auto-Waiting

Playwright auto-waits for elements. Avoid manual waits:

```typescript
// ❌ Avoid
await page.waitForTimeout(3000);
await page.click('[data-test="button"]');

// ✅ Prefer
await page.click('[data-test="button"]');
```

### Assertions

Use Playwright's `expect` for assertions:

```typescript
import { expect } from '@playwright/test';

// ✅ Web-first assertions
await expect(page.locator('[data-test="message"]')).toBeVisible();
await expect(page.locator('[data-test="title"]')).toHaveText('Welcome');
```

---

## 🐛 Troubleshooting

### Issue: Browsers not installed

**Error:** `Executable doesn't exist`

**Solution:**
```bash
npx playwright install
```

### Issue: Tests failing intermittently

**Solution:**
- Check for race conditions
- Increase timeouts in `playwright.config.ts`
- Use proper auto-waiting instead of `waitForTimeout`

### Issue: "Address already in use" error

**Solution:**
```bash
# Find and kill the process using the port
lsof -ti:3000 | xargs kill -9
```

### Issue: TypeScript compilation errors

**Solution:**
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Allure command not found

**Solution:**
```bash
# Install Allure globally (macOS)
brew install allure

# Or use npx
npx allure serve reports/allure-results
```

---

## 🔧 Maintenance

### Update Dependencies

```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Update Playwright
npm install @playwright/test@latest
npx playwright install
```

### Clean Reports

```bash
# Remove all generated reports
rm -rf reports/*

# Or keep directory structure
rm -rf reports/cucumber-report/*
rm -rf reports/allure-results/*
rm -rf reports/screenshots/*
rm -rf reports/videos/*
rm -rf reports/traces/*
```

---

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber Documentation](https://cucumber.io/docs/cucumber/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Allure Documentation](https://docs.qameta.io/allure/)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

Created with ❤️ by Test Automation Team

---

## 🎉 Getting Started Checklist

- [ ] Install Node.js and npm
- [ ] Clone the repository
- [ ] Run `npm install`
- [ ] Run `npx playwright install`
- [ ] Configure `.env` file (optional)
- [ ] Run `npm test` to execute tests
- [ ] Run `npm run report` to view HTML report
- [ ] Run `npm run allure:serve` to view Allure report

**Happy Testing! 🚀**