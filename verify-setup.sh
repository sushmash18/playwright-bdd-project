#!/bin/bash

# Verification script for Playwright + Cucumber E2E Framework
echo "🔍 Verifying Playwright + Cucumber E2E Framework setup..."
echo ""

EXIT_CODE=0

# Check Node.js
echo "📦 Checking Node.js..."
if command -v node &> /dev/null; then
    echo "✅ Node.js $(node -v) installed"
else
    echo "❌ Node.js not found"
    EXIT_CODE=1
fi

# Check npm
echo "📦 Checking npm..."
if command -v npm &> /dev/null; then
    echo "✅ npm $(npm -v) installed"
else
    echo "❌ npm not found"
    EXIT_CODE=1
fi

# Check node_modules
echo "📦 Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules directory exists"
else
    echo "❌ node_modules not found. Run: npm install"
    EXIT_CODE=1
fi

# Check Playwright browsers
echo "🎭 Checking Playwright browsers..."
if npx playwright --version &> /dev/null; then
    echo "✅ Playwright installed"
else
    echo "❌ Playwright not found"
    EXIT_CODE=1
fi

# Check project structure
echo "📁 Checking project structure..."

REQUIRED_DIRS=(
    "src/pages"
    "src/step-definitions"
    "src/hooks"
    "src/support"
    "src/utils"
    "features/auth"
    "features/product"
    "features/cart"
    "features/checkout"
    "features/edgeCases"
    "test-data"
    "reports"
)

for dir in "${REQUIRED_DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ $dir exists"
    else
        echo "❌ $dir not found"
        EXIT_CODE=1
    fi
done

# Check required files
echo ""
echo "📄 Checking required files..."

REQUIRED_FILES=(
    "package.json"
    "tsconfig.json"
    "playwright.config.ts"
    "cucumber.js"
    "README.md"
    ".gitignore"
    ".env.example"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file not found"
        EXIT_CODE=1
    fi
done

echo ""

if [ $EXIT_CODE -eq 0 ]; then
    echo "🎉 All checks passed! Setup is complete."
    echo ""
    echo "You can now run tests with: npm test"
else
    echo "❌ Some checks failed. Please review the errors above."
fi

exit $EXIT_CODE