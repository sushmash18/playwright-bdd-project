# 📁 Project Structure Documentation

This document provides a detailed explanation of the project structure and the purpose of each file and directory.

---

## 📂 Root Directory Files

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Node.js project configuration, dependencies, and scripts |
| `tsconfig.json` | TypeScript compiler configuration |
| `playwright.config.ts` | Playwright test configuration (browsers, timeouts, screenshots) |
| `cucumber.js` | Cucumber test framework configuration |
| `.env.example` | Environment variables template |
| `.gitignore` | Git ignore patterns |
| `.npmrc` | NPM configuration |
| `.editorconfig` | Editor configuration for consistent coding styles |

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Comprehensive project documentation |
| `QUICKSTART.md` | Quick start guide for getting started fast |
| `PROJECT_STRUCTURE.md` | This file - detailed structure documentation |

### Scripts

| File | Purpose |
|------|---------|
| `setup.sh` | Automated setup script for initial project setup |
| `verify-setup.sh` | Verification script to check if setup is complete |

---

## 📂 Directory Structure

### `src/` - Source Code

All application source code and test implementation files.

#### `src/pages/` - Page Object Model

**Purpose:** Contains page object classes following the Page Object Model (POM) design pattern.

| File | Description |
|------|-------------|
| `BasePage.ts` | Base class with common methods used by all page objects |
| `HomePage.ts` | Home page object with methods for search, navigation, filters |
| `LoginPage.ts` | Login page object for authentication actions |
| `ProductPage.ts` | Product details page object for viewing and adding products |
| `CartPage.ts` | Shopping cart page object for cart management |
| `CheckoutPage.ts` | Checkout page object for completing purchases |

**Key Features:**
- Encapsulates page-specific locators
- Provides reusable methods for page interactions
- Uses Playwright locators (getByRole, getByText, data-test)
- Follows async/await pattern
- Type-safe with TypeScript

#### `src/step-definitions/` - Cucumber Step Implementations

**Purpose:** Contains step definition files that implement Gherkin steps from feature files.

| File | Implements Steps For |
|------|---------------------|
| `auth-steps.ts` | Authentication scenarios (login, logout) |
| `product-steps.ts` | Product search, filter, sort scenarios |
| `cart-steps.ts` | Shopping cart operations |
| `checkout-steps.ts` | Checkout process |
| `edge-case-steps.ts` | Edge cases and negative scenarios |
| `common-steps.ts` | Reusable common steps across features |

**Key Features:**
- Uses Cucumber annotations (@Given, @When, @Then)
- Accesses page objects via CustomWorld context
- Implements business logic for test steps
- Type-safe with CustomWorld interface

#### `src/hooks/` - Test Lifecycle Hooks

**Purpose:** Contains Before/After hooks for test setup and teardown.

| File | Description |
|------|-------------|
| `hooks.ts` | Test lifecycle management (browser setup/teardown, screenshots) |

**Responsibilities:**
- Initialize browser before each scenario
- Close browser after each scenario
- Capture screenshots on failure
- Attach artifacts to test reports
- Create necessary directories
- Logging test execution

#### `src/support/` - Support Files

**Purpose:** Contains supporting classes and utilities for test execution.

| File | Description |
|------|-------------|
| `world.ts` | Custom World context that shares state across steps |

**World Context Features:**
- Browser instance management
- Page object instances
- Test data storage (Map)
- Shared across all step definitions
- Provides context isolation per scenario

#### `src/utils/` - Utility Modules

**Purpose:** Contains reusable utility functions and helpers.

| File | Purpose |
|------|---------|
| `logger.ts` | Logging utility with colored console output and file logging |
| `report-generator.ts` | Cucumber HTML report generation script |
| `test-data-reader.ts` | JSON test data reader with helper methods |
| `wait-helper.ts` | Wait utilities for complex scenarios |

---

### `features/` - Gherkin Feature Files

**Purpose:** Contains BDD feature files written in Gherkin syntax.

#### Feature Organization

```
features/
├── auth/
│   └── login.feature              # Authentication scenarios
├── product/
│   └── product-search.feature     # Product search and filtering
├── cart/
│   └── shopping-cart.feature      # Shopping cart management
├── checkout/
│   └── checkout.feature           # Checkout process
└── edgeCases/
    └── edge-cases.feature         # Edge cases and negative tests
```

**Feature File Contents:**
- Feature description
- Background steps (common setup)
- Scenarios with Given-When-Then steps
- Tags for test organization (@smoke, @regression)

---

### `test-data/` - Test Data Files

**Purpose:** Contains JSON files with test data for different scenarios.

| File | Contains |
|------|----------|
| `credentials.json` | User credentials (valid, invalid, admin) |
| `products.json` | Product search terms and filters |
| `checkout.json` | Billing and payment information |

**Benefits:**
- Separates test data from test code
- Easy to maintain and update
- Supports data-driven testing
- JSON format for easy parsing

---

### `reports/` - Test Reports and Artifacts

**Purpose:** Contains generated test reports and artifacts.

```
reports/
├── cucumber-report/        # Cucumber HTML reports
├── allure-results/         # Allure test results
├── allure-report/          # Generated Allure HTML report
├── screenshots/            # Failure screenshots
├── videos/                 # Test execution videos
├── traces/                 # Playwright traces
└── test-execution.log      # Execution logs
```

**Generated Artifacts:**
- HTML reports (Cucumber & Allure)
- JSON results for CI/CD integration
- Screenshots on test failure
- Video recordings (when enabled)
- Playwright traces for debugging
- Execution logs

---

### `.vscode/` - VS Code Configuration

**Purpose:** VS Code specific configuration for better IDE experience.

| File | Purpose |
|------|---------|
| `settings.json` | Editor settings, formatters, Cucumber autocomplete |
| `extensions.json` | Recommended extensions for the project |
| `launch.json` | Debug configurations for running and debugging tests |

**IDE Features:**
- Cucumber step autocomplete
- Playwright debugging
- Format on save
- TypeScript IntelliSense
- Gherkin syntax highlighting

---

## 🔄 Data Flow

```
1. Feature File (features/*.feature)
   ↓
2. Cucumber reads Gherkin steps
   ↓
3. Step Definitions (src/step-definitions/*.ts)
   ↓
4. Access CustomWorld context
   ↓
5. Call Page Object methods (src/pages/*.ts)
   ↓
6. Interact with Browser via Playwright
   ↓
7. Assertions and Validations
   ↓
8. Generate Reports (reports/)
```

---

## 🎯 Design Patterns Used

### 1. **Page Object Model (POM)**
- Each page has its own class
- Encapsulates page structure and behavior
- Promotes code reuse and maintainability

### 2. **World Context Pattern**
- Shares state across step definitions
- Provides browser and page instances
- Enables data passing between steps

### 3. **Behavior-Driven Development (BDD)**
- Gherkin syntax for test scenarios
- Business-readable test descriptions
- Collaboration between technical and non-technical stakeholders

### 4. **Utility Pattern**
- Common utilities in separate modules
- Reusable across the framework
- Single responsibility principle

---

## 📊 Test Execution Flow

```
┌─────────────────────┐
│  npm test           │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│  cucumber.js config │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│  Before Hook        │
│  - Init browser     │
│  - Create context   │
│  - Navigate to URL  │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│  Execute Scenario   │
│  - Given steps      │
│  - When steps       │
│  - Then steps       │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│  After Hook         │
│  - Screenshot       │
│  - Close browser    │
│  - Save trace       │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│  Generate Reports   │
└─────────────────────┘
```

---

## 🔧 Customization Guide

### Adding a New Page Object

1. Create file in `src/pages/NewPage.ts`
2. Extend `BasePage`
3. Define locators
4. Implement page methods
5. Add to CustomWorld in `world.ts`

### Adding a New Feature

1. Create feature file in `features/category/new.feature`
2. Write Gherkin scenarios
3. Create step definitions in `src/step-definitions/new-steps.ts`
4. Implement step logic using page objects

### Adding Test Data

1. Create or update JSON file in `test-data/`
2. Use `TestDataReader` utility to access data
3. Reference data in step definitions

---

## 📈 Scalability Considerations

The framework is designed to scale:

- ✅ Modular structure - easy to add new pages/features
- ✅ Parallel execution - run tests concurrently
- ✅ Page Object Model - maintainable as application grows
- ✅ Centralized configuration - single source of truth
- ✅ Reusable utilities - avoid code duplication
- ✅ Tagged scenarios - run specific test suites
- ✅ CI/CD ready - JSON reports for integration

---

## 🎓 Learning Path

1. **Beginners:** Start with `QUICKSTART.md`
2. **Understanding structure:** Read this file
3. **Writing tests:** Study feature files and step definitions
4. **Advanced:** Explore hooks, utilities, and page objects
5. **Customization:** Modify configurations for your needs

---

**For more information, refer to [README.md](README.md) or [QUICKSTART.md](QUICKSTART.md)**