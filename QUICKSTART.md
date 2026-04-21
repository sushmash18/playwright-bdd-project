# 🚀 Quick Start Guide

Get up and running with the Playwright + Cucumber E2E Framework in under 5 minutes!

## ⚡ Automated Setup (Recommended)

### Option 1: Using Setup Script

```bash
# Make the script executable (if not already)
chmod +x setup.sh

# Run the setup script
./setup.sh
```

The script will:
- ✅ Check Node.js and npm installation
- ✅ Install all dependencies
- ✅ Install Playwright browsers
- ✅ Create .env file
- ✅ Create report directories

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install

# 3. Create environment file (optional)
cp .env.example .env

# 4. Create report directories
mkdir -p reports/{cucumber-report,allure-results,screenshots,videos,traces}
```

---

## 🧪 Running Your First Test

### Run All Tests

```bash
npm test
```

### Run Smoke Tests Only

```bash
npm run test:smoke
```

### Run in Headed Mode (See Browser)

```bash
HEADLESS=false npm test
```

---

## 📊 View Reports

### Cucumber HTML Report

```bash
npm run report
```

Report opens automatically in your browser at:
`reports/cucumber-report/cucumber-html-report.html`

### Allure Report

```bash
npm run allure:serve
```

Allure opens automatically with an interactive dashboard.

---

## 🎯 Run Specific Tests

### By Feature File

```bash
npx cucumber-js features/auth/login.feature
```

### By Tags

```bash
# Smoke tests
npx cucumber-js --tags @smoke

# Regression tests
npx cucumber-js --tags @regression

# Specific feature
npx cucumber-js --tags @cart
```

### By Scenario Line Number

```bash
npx cucumber-js features/auth/login.feature:7
```

---

## 🔍 Verify Setup

Run the verification script to check your setup:

```bash
chmod +x verify-setup.sh
./verify-setup.sh
```

---

## 🐛 Debugging Failed Tests

### View Screenshots

Failed test screenshots are automatically saved:

```
reports/screenshots/
```

### View Playwright Traces

```bash
npx playwright show-trace reports/traces/trace-<timestamp>.zip
```

### View Execution Logs

```
reports/test-execution.log
```

---

## 📝 Writing Your First Test

### 1. Create a Feature File

```gherkin
# features/example/my-test.feature
@myTest
Feature: My First Test

  @smoke
  Scenario: Verify homepage loads
    Given user is on the homepage
    Then page title should be "Practice Software Testing"
```

### 2. Run Your Test

```bash
npx cucumber-js features/example/my-test.feature
```

---

## 🎨 IDE Setup (VS Code)

### Install Recommended Extensions

1. **Cucumber (Gherkin) Full Support**
2. **Playwright Test for VSCode**
3. **ESLint**
4. **Prettier**

### Open Project in VS Code

```bash
code .
```

---

## 🔧 Configuration

### Change Browser

Edit `.env` file:

```env
BROWSER=chromium  # or firefox, webkit
```

### Enable Video Recording

Edit `.env` file:

```env
VIDEO=true
```

### Adjust Parallel Workers

Edit `cucumber.js`:

```javascript
parallel: 5  // Increase or decrease
```

---

## 📚 Common Commands Cheat Sheet

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:smoke` | Run smoke tests |
| `npm run test:regression` | Run regression tests |
| `npm run test:parallel` | Run tests in parallel |
| `npm run report` | Generate Cucumber HTML report |
| `npm run allure:serve` | View Allure report |
| `npx playwright show-trace <file>` | Debug trace file |
| `HEADLESS=false npm test` | Run with visible browser |
| `BROWSER=firefox npm test` | Run on Firefox |

---

## 🆘 Need Help?

- 📖 Read the full [README.md](README.md)
- 🐛 Check [Troubleshooting](README.md#-troubleshooting) section
- 💬 Review [Best Practices](README.md#-best-practices)

---

## ✅ Checklist

- [ ] Node.js v18+ installed
- [ ] Run `./setup.sh` or `npm install`
- [ ] Run `npx playwright install`
- [ ] Run `npm test` successfully
- [ ] View report with `npm run report`
- [ ] Read README.md for detailed docs

**You're all set! Happy Testing! 🎉**