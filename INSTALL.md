# 📦 Installation Guide

Complete step-by-step installation guide for the Playwright + Cucumber E2E Framework.

---

## 🔍 Prerequisites Check

Before installation, verify you have:

```bash
# Check Node.js (requires v18+)
node --version
# Expected output: v18.x.x or higher

# Check npm (requires v9+)
npm --version
# Expected output: v9.x.x or higher

# Check Git
git --version
# Expected output: git version x.x.x
```

If any command fails, install the missing software:
- **Node.js**: https://nodejs.org/ (Download LTS version)
- **Git**: https://git-scm.com/downloads

---

## 🚀 Method 1: Automated Setup (Recommended)

### Single Command Setup

```bash
./setup.sh
```

This script will:
1. ✅ Verify Node.js and npm versions
2. ✅ Install all npm dependencies
3. ✅ Install Playwright browsers (Chromium, Firefox, WebKit)
4. ✅ Create `.env` file from template
5. ✅ Create all necessary directories
6. ✅ Verify installation

**Time Required:** 3-5 minutes

---

## 🔧 Method 2: Manual Setup

If you prefer manual installation or the automated script fails:

### Step 1: Install Dependencies

```bash
npm install
```

This installs:
- Playwright (@playwright/test)
- Cucumber (@cucumber/cucumber)
- TypeScript and ts-node
- Allure reporter
- cucumber-html-reporter
- All type definitions

**Time:** 1-2 minutes

### Step 2: Install Playwright Browsers

```bash
npx playwright install
```

Or use the npm script:

```bash
npm run playwright:install
```

This downloads browser binaries:
- Chromium (~300MB)
- Firefox (~90MB)
- WebKit (~80MB)

**Time:** 2-3 minutes (depends on internet speed)

### Step 3: Create Environment File

```bash
cp .env.example .env
```

Edit `.env` if you want to customize:
- Base URL
- Browser selection
- Headless mode
- Parallel workers

### Step 4: Create Report Directories

```bash
mkdir -p reports/cucumber-report
mkdir -p reports/allure-results
mkdir -p reports/screenshots
mkdir -p reports/videos
mkdir -p reports/traces
```

---

## ✅ Verify Installation

Run the verification script:

```bash
chmod +x verify-setup.sh
./verify-setup.sh
```

Expected output:
```
✅ Node.js vX.X.X installed
✅ npm vX.X.X installed
✅ node_modules directory exists
✅ Playwright installed
✅ All required directories exist
✅ All required files exist
🎉 All checks passed! Setup is complete.
```

---

## 🧪 Test Installation

Run a quick smoke test:

```bash
npm run test:smoke
```

This runs a subset of critical tests to verify everything works.

**Expected Duration:** 30-60 seconds

---

## 🎯 Post-Installation Steps

### 1. Verify Playwright Browsers

```bash
npx playwright --version
```

### 2. List Installed Browsers

```bash
npx playwright list-files
```

### 3. Run First Test

```bash
# Run all tests
npm test

# Or run specific feature
npx cucumber-js features/auth/login.feature
```

### 4. Generate Report

```bash
npm run report
```

---

## 🐛 Troubleshooting Installation

### Issue: npm install fails with EACCES error

**Solution:**
```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

### Issue: Playwright browsers not installing

**Solution:**
```bash
# Install with system dependencies (Linux)
npx playwright install --with-deps

# Or force reinstall
npx playwright install --force
```

### Issue: TypeScript compilation errors

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue: Permission denied on setup.sh

**Solution:**
```bash
chmod +x setup.sh
./setup.sh
```

### Issue: Cannot find module errors

**Solution:**
```bash
# Reinstall dependencies
npm install

# Or install specific missing module
npm install <module-name>
```

---

## 🔄 Updating Dependencies

### Check for Updates

```bash
npm outdated
```

### Update All Packages

```bash
npm update
```

### Update Playwright

```bash
npm install @playwright/test@latest
npx playwright install
```

### Update Cucumber

```bash
npm install @cucumber/cucumber@latest
```

---

## 🖥️ Platform-Specific Notes

### macOS

```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js via Homebrew
brew install node

# Install Allure (for reports)
brew install allure
```

### Windows

```bash
# Using Chocolatey
choco install nodejs

# Or download installer from nodejs.org

# Install Allure
scoop install allure
```

### Linux (Ubuntu/Debian)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Playwright system dependencies
npx playwright install-deps
```

---

## 📊 Disk Space Requirements

| Component | Size |
|-----------|------|
| Node modules | ~500MB |
| Playwright browsers | ~470MB |
| **Total** | **~1GB** |

Ensure you have at least **2GB** of free disk space.

---

## 🌐 Network Requirements

Installation requires internet access to download:
- npm packages from registry.npmjs.org
- Playwright browser binaries from playwright.azureedge.net

**Estimated Download:** ~500MB-1GB

---

## ✅ Installation Checklist

- [ ] Node.js v18+ installed
- [ ] npm v9+ installed
- [ ] Git installed
- [ ] Cloned/downloaded project
- [ ] `npm install` completed successfully
- [ ] `npx playwright install` completed
- [ ] `.env` file created
- [ ] `./verify-setup.sh` passed all checks
- [ ] `npm test` runs successfully
- [ ] Reports generated with `npm run report`

---

## 🎉 Success Criteria

Installation is complete when:

1. ✅ All dependencies installed
2. ✅ Playwright browsers downloaded
3. ✅ Verification script passes
4. ✅ Test execution works
5. ✅ Reports generate successfully

---

## 📞 Need Help?

If you encounter issues:

1. Check [Troubleshooting](#-troubleshooting-installation) section above
2. Review [README.md](README.md) troubleshooting
3. Check Playwright docs: https://playwright.dev/docs/intro
4. Check Cucumber docs: https://cucumber.io/docs/installation/

---

## 🚀 Ready to Test!

Once installation is complete, proceed to:
- [QUICKSTART.md](QUICKSTART.md) for running tests
- [README.md](README.md) for comprehensive documentation
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture details

**Happy Testing! 🎭🥒**