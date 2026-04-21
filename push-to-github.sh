#!/bin/bash

# Script to push Playwright-Cucumber framework to GitHub
# Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                ║"
echo "║           📤 PUSH TO GITHUB - AUTOMATED SCRIPT                 ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if username is provided
if [ -z "$1" ]; then
    echo "❌ Error: GitHub username not provided"
    echo ""
    echo "Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME"
    echo ""
    echo "Example: ./push-to-github.sh johnsmith"
    echo ""
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME="playwright-cucumber-e2e-framework"
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo "📋 Configuration:"
echo "   GitHub Username: $GITHUB_USERNAME"
echo "   Repository Name: $REPO_NAME"
echo "   Repository URL:  $REPO_URL"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Error: Git is not installed"
    echo "Please install Git first: https://git-scm.com/downloads"
    exit 1
fi

echo "✅ Git is installed: $(git --version)"
echo ""

# Check if already a git repository
if [ -d ".git" ]; then
    echo "⚠️  This is already a git repository"
    echo ""
    read -p "Do you want to continue? This will add a new remote. (y/n): " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Aborted by user"
        exit 1
    fi
else
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git initialized"
    echo ""
fi

# Check if there are any changes to commit
if git diff --quiet && git diff --cached --quiet 2>/dev/null; then
    if ! git rev-parse HEAD >/dev/null 2>&1; then
        echo "📝 Adding all files..."
        git add .
        echo "✅ Files added to staging"
        echo ""

        echo "💾 Creating initial commit..."
        git commit -m "Initial commit: Complete E2E test automation framework with Playwright, Cucumber, and CI/CD pipeline"
        echo "✅ Initial commit created"
        echo ""
    else
        echo "ℹ️  No changes to commit"
        echo ""
    fi
else
    echo "📝 Adding files to staging..."
    git add .
    echo "✅ Files added"
    echo ""

    echo "💾 Creating commit..."
    git commit -m "Update: E2E test automation framework"
    echo "✅ Commit created"
    echo ""
fi

# Rename branch to main
echo "🔄 Ensuring branch is named 'main'..."
git branch -M main
echo "✅ Branch renamed to main"
echo ""

# Check if remote already exists
if git remote | grep -q "^origin$"; then
    echo "⚠️  Remote 'origin' already exists"
    EXISTING_URL=$(git remote get-url origin)
    echo "   Current URL: $EXISTING_URL"
    echo ""

    if [ "$EXISTING_URL" != "$REPO_URL" ]; then
        read -p "Do you want to update it to: $REPO_URL? (y/n): " -n 1 -r
        echo ""
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            git remote set-url origin "$REPO_URL"
            echo "✅ Remote URL updated"
        else
            echo "ℹ️  Keeping existing remote URL"
        fi
    else
        echo "✅ Remote URL is correct"
    fi
else
    echo "🔗 Adding remote repository..."
    git remote add origin "$REPO_URL"
    echo "✅ Remote added: $REPO_URL"
fi
echo ""

# Display next steps
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "🎯 BEFORE PUSHING:"
echo ""
echo "1. Create repository on GitHub:"
echo "   → Go to: https://github.com/new"
echo "   → Repository name: $REPO_NAME"
echo "   → Make it Public (recommended)"
echo "   → DO NOT initialize with README"
echo "   → Click 'Create repository'"
echo ""
echo "2. Create Personal Access Token (if you don't have one):"
echo "   → Go to: https://github.com/settings/tokens"
echo "   → Generate new token (classic)"
echo "   → Select scope: 'repo'"
echo "   → Copy the token"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""
read -p "Have you completed the above steps? (y/n): " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "⏸️  Push paused. Complete the steps above first."
    echo ""
    echo "When ready, run:"
    echo "   git push -u origin main"
    echo ""
    exit 0
fi

echo ""
echo "🚀 Pushing to GitHub..."
echo "   Repository: $REPO_URL"
echo ""
echo "⚠️  You will be prompted for:"
echo "   Username: $GITHUB_USERNAME"
echo "   Password: YOUR_PERSONAL_ACCESS_TOKEN (not your password!)"
echo ""

# Push to GitHub
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo ""
    echo "✅ SUCCESS! Your code is now on GitHub!"
    echo ""
    echo "🔗 Repository URL:"
    echo "   https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo ""
    echo "📊 Next Steps:"
    echo ""
    echo "1. Enable GitHub Pages for Allure reports:"
    echo "   → Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME/settings/pages"
    echo "   → Source: Deploy from branch 'gh-pages'"
    echo "   → Click Save"
    echo ""
    echo "2. View your GitHub Actions workflows:"
    echo "   → Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME/actions"
    echo ""
    echo "3. Your Allure report will be available at:"
    echo "   → https://$GITHUB_USERNAME.github.io/$REPO_NAME/"
    echo "   (after first workflow run)"
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo ""
else
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo ""
    echo "❌ Push failed!"
    echo ""
    echo "Common issues:"
    echo ""
    echo "1. Authentication failed:"
    echo "   → Make sure you're using a Personal Access Token, not password"
    echo "   → Create token at: https://github.com/settings/tokens"
    echo ""
    echo "2. Repository doesn't exist:"
    echo "   → Create it first at: https://github.com/new"
    echo ""
    echo "3. Permission denied:"
    echo "   → Check your token has 'repo' scope"
    echo ""
    echo "To try again, run:"
    echo "   git push -u origin main"
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo ""
    exit 1
fi