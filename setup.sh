#!/bin/bash

# Setup script for Playwright + Cucumber E2E Framework
echo "🚀 Setting up Playwright + Cucumber E2E Framework..."
echo ""

# Check Node.js installation
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version must be 18 or higher. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Check npm installation
echo "📦 Checking npm installation..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm $(npm -v) detected"
echo ""

# Install dependencies
echo "📥 Installing project dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Install Playwright browsers
echo "🎭 Installing Playwright browsers..."
npx playwright install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Playwright browsers"
    exit 1
fi

echo "✅ Playwright browsers installed successfully"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. You can customize it as needed."
else
    echo "ℹ️  .env file already exists"
fi

echo ""

# Create necessary directories
echo "📁 Creating report directories..."
mkdir -p reports/cucumber-report
mkdir -p reports/allure-results
mkdir -p reports/screenshots
mkdir -p reports/videos
mkdir -p reports/traces

echo "✅ Report directories created"
echo ""

echo "🎉 Setup completed successfully!"
echo ""
echo "📚 Next steps:"
echo "   1. Review and customize .env file (optional)"
echo "   2. Run tests: npm test"
echo "   3. Generate reports: npm run report"
echo "   4. View Allure report: npm run allure:serve"
echo ""
echo "Happy Testing! 🚀"