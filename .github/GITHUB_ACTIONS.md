# 🚀 GitHub Actions CI/CD Documentation

Complete guide for GitHub Actions workflows in this project.

---

## 📋 Available Workflows

### 1. **Main CI Pipeline** (`ci.yml`)

**Triggers:**
- Push to `main`, `master`, or `develop` branches
- Pull requests to `main`, `master`, or `develop` branches
- Manual dispatch with custom options

**What it does:**
- ✅ Runs all E2E tests
- ✅ Tests on 3 browsers (Chromium, Firefox, WebKit)
- ✅ Parallel execution using matrix strategy
- ✅ Generates Cucumber HTML reports
- ✅ Generates Allure reports
- ✅ Uploads artifacts (reports, screenshots, videos, traces)
- ✅ Publishes Allure report to GitHub Pages

**Artifacts Generated:**
- Cucumber HTML reports (per browser)
- Allure results (per browser)
- Screenshots (on failure)
- Videos (on failure)
- Playwright traces (on failure)
- Test execution logs

**Duration:** ~8-12 minutes

---

### 2. **Smoke Tests** (`smoke-tests.yml`)

**Triggers:**
- Push to `main`, `master`, or `develop` branches
- Pull requests
- Scheduled (every 6 hours)
- Manual dispatch

**What it does:**
- ✅ Runs critical smoke tests (@smoke tag)
- ✅ Quick validation (Chromium only)
- ✅ Fast feedback (~2-3 minutes)
- ✅ Alerts on failure

**Use Case:** Fast validation for critical functionality

**Duration:** ~2-3 minutes

---

### 3. **Nightly Regression** (`nightly.yml`)

**Triggers:**
- Scheduled (every night at 2 AM UTC)
- Manual dispatch

**What it does:**
- ✅ Comprehensive regression testing
- ✅ All browsers (Chromium, Firefox, WebKit)
- ✅ Sharded execution (3 shards per browser)
- ✅ Full test coverage
- ✅ Detailed reporting

**Use Case:** Catch regressions overnight

**Duration:** ~15-20 minutes (parallel shards)

---

### 4. **PR Quality Checks** (`pr-checks.yml`)

**Triggers:**
- Pull requests to `main`, `master`, or `develop`

**What it does:**
- ✅ TypeScript compilation check
- ✅ Feature file validation
- ✅ Page object validation
- ✅ Test data JSON validation
- ✅ Quick smoke tests
- ✅ PR summary generation

**Use Case:** Ensure PR quality before merge

**Duration:** ~3-4 minutes

---

### 5. **Manual Test Execution** (`manual-run.yml`)

**Triggers:**
- Manual dispatch only

**What it does:**
- ✅ Flexible test execution
- ✅ Choose browser (Chromium, Firefox, WebKit)
- ✅ Choose test suite (Smoke, Regression, All)
- ✅ Run specific feature file
- ✅ Configure headless mode
- ✅ Set parallel workers

**Use Case:** On-demand testing with custom configuration

**Duration:** Varies based on selection

---

## 🔧 Setup Instructions

### 1. Enable GitHub Actions

GitHub Actions is enabled by default for public repositories. For private repositories:

1. Go to **Settings** → **Actions** → **General**
2. Enable **Allow all actions**
3. Click **Save**

### 2. Configure GitHub Pages (for Allure Reports)

1. Go to **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **gh-pages** / root
4. Click **Save**

**Allure Report URL:**
```
https://<username>.github.io/<repository-name>/
```

### 3. Add Secrets (Optional)

If you need to add secrets (API keys, credentials, etc.):

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add your secrets

Example secrets you might need:
- `SLACK_WEBHOOK_URL` - For Slack notifications
- `DISCORD_WEBHOOK` - For Discord notifications
- `TEST_USER_PASSWORD` - For test user credentials

---

## 🎯 Workflow Usage

### Running CI Pipeline

**Automatic:**
```bash
# Push to main branch
git push origin main

# Create/update PR
git push origin feature-branch
```

**Manual:**
1. Go to **Actions** tab
2. Select **E2E Test Automation CI**
3. Click **Run workflow**
4. Select options:
   - Browser: chromium/firefox/webkit/all
   - Test suite: all/smoke/regression
5. Click **Run workflow**

---

### Running Smoke Tests

**Automatic:**
- Runs every 6 hours
- Runs on push/PR

**Manual:**
1. Go to **Actions** tab
2. Select **Smoke Tests**
3. Click **Run workflow**
4. Click **Run workflow** (confirm)

---

### Running Nightly Regression

**Automatic:**
- Runs every night at 2 AM UTC

**Manual:**
1. Go to **Actions** tab
2. Select **Nightly Regression Tests**
3. Click **Run workflow**
4. Click **Run workflow** (confirm)

---

### Running Manual Tests

1. Go to **Actions** tab
2. Select **Manual Test Execution**
3. Click **Run workflow**
4. Configure options:
   - **Browser:** chromium, firefox, or webkit
   - **Test Suite:** smoke, regression, or all
   - **Feature File:** (optional) specific feature path
   - **Headless:** true/false
   - **Parallel Workers:** 1-5
5. Click **Run workflow**

Example configurations:

**Quick Smoke Test:**
- Browser: chromium
- Test Suite: smoke
- Headless: true
- Workers: 1

**Full Regression on Firefox:**
- Browser: firefox
- Test Suite: regression
- Headless: true
- Workers: 3

**Specific Feature Test:**
- Browser: chromium
- Test Suite: all
- Feature File: features/auth/login.feature
- Headless: false
- Workers: 1

---

## 📊 Viewing Reports

### Cucumber HTML Reports

1. Go to **Actions** tab
2. Click on completed workflow run
3. Scroll to **Artifacts** section
4. Download `cucumber-report-<browser>`
5. Extract and open `cucumber-html-report.html`

### Allure Reports

**Option 1: GitHub Pages (Automatic)**

Visit: `https://<username>.github.io/<repository-name>/`

**Option 2: Download Artifacts**

1. Download `allure-results-<browser>` artifact
2. Install Allure locally:
   ```bash
   brew install allure  # macOS
   scoop install allure # Windows
   ```
3. Generate and view report:
   ```bash
   allure serve path/to/allure-results
   ```

### Screenshots, Videos, Traces

1. Download artifacts from failed workflow runs
2. Screenshots: View `.png` files
3. Videos: View `.webm` files
4. Traces: Use Playwright trace viewer
   ```bash
   npx playwright show-trace path/to/trace.zip
   ```

---

## 🎨 Workflow Customization

### Change Schedule

Edit `.github/workflows/smoke-tests.yml`:

```yaml
on:
  schedule:
    # Change to run every 4 hours
    - cron: '0 */4 * * *'
```

Cron syntax help: https://crontab.guru/

### Change Browsers

Edit matrix in `.github/workflows/ci.yml`:

```yaml
strategy:
  matrix:
    browser: [chromium]  # Remove firefox, webkit for faster runs
```

### Change Node Version

Edit `env` section:

```yaml
env:
  NODE_VERSION: '20'  # Update to Node.js 20
```

### Add Slack Notifications

Add this step at the end of workflow:

```yaml
- name: Slack Notification
  if: failure()
  uses: slackapi/slack-github-action@v1
  with:
    webhook-url: ${{ secrets.SLACK_WEBHOOK_URL }}
    payload: |
      {
        "text": "❌ E2E Tests Failed!",
        "blocks": [
          {
            "type": "section",
            "text": {
              "type": "mrkdwn",
              "text": "E2E tests failed in ${{ github.repository }}"
            }
          }
        ]
      }
```

### Change Artifact Retention

Update retention days:

```yaml
- name: Upload Report
  uses: actions/upload-artifact@v4
  with:
    name: report
    path: reports/
    retention-days: 7  # Change from 30 to 7 days
```

---

## 📈 Best Practices

### 1. **Use Matrix Strategy**
Run tests in parallel across browsers to reduce CI time.

### 2. **Fail-Fast Strategy**
```yaml
strategy:
  fail-fast: false  # Continue other jobs even if one fails
```

### 3. **Conditional Steps**
```yaml
- name: Upload Screenshots
  if: failure()  # Only run on failure
```

### 4. **Cache Dependencies**
```yaml
- uses: actions/cache@v3
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
```

### 5. **Artifact Management**
- Keep successful run artifacts for 7 days
- Keep failed run artifacts for 30 days

### 6. **Test Sharding**
For large test suites, use sharding:
```yaml
strategy:
  matrix:
    shard: [1/4, 2/4, 3/4, 4/4]
```

---

## 🐛 Troubleshooting

### Workflow Not Running

**Check:**
- Workflow file syntax (use YAML validator)
- Branch names in triggers match your branches
- Actions are enabled in repository settings

### Tests Failing in CI but Pass Locally

**Common Issues:**
- Environment differences
- Timing issues (increase timeouts)
- Missing dependencies
- Headless mode differences

**Solutions:**
```yaml
env:
  CI: true
  PWDEBUG: 1  # Enable Playwright debug mode
```

### Artifacts Not Uploading

**Check:**
- Path exists: Ensure reports directory is created
- Artifact size: GitHub has 500MB limit per artifact
- Permissions: Ensure workflow has write permissions

### Browser Installation Issues

**Use:**
```yaml
- name: Install Playwright browsers
  run: npx playwright install --with-deps
```

The `--with-deps` flag installs system dependencies.

---

## 📊 Status Badges

Add status badges to your README:

```markdown
![CI Status](https://github.com/<username>/<repo>/workflows/E2E%20Test%20Automation%20CI/badge.svg)
![Smoke Tests](https://github.com/<username>/<repo>/workflows/Smoke%20Tests/badge.svg)
![Nightly](https://github.com/<username>/<repo>/workflows/Nightly%20Regression%20Tests/badge.svg)
```

---

## 🔐 Security

### Secrets Management

**Never commit:**
- Passwords
- API keys
- Tokens
- Credentials

**Always use:**
- GitHub Secrets
- Environment variables

### Branch Protection

Enable branch protection rules:
1. Go to **Settings** → **Branches**
2. Add rule for `main` branch
3. Enable:
   - Require status checks to pass
   - Require PR reviews
   - Include administrators

---

## 📚 Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Playwright CI Documentation](https://playwright.dev/docs/ci)
- [Allure Report](https://docs.qameta.io/allure/)
- [Cron Expression Generator](https://crontab.guru/)

---

## 🎉 Quick Reference

| Workflow | Trigger | Duration | Browsers | Use Case |
|----------|---------|----------|----------|----------|
| **CI** | Push/PR | 8-12 min | All (3) | Full validation |
| **Smoke** | Push/PR/Schedule | 2-3 min | Chromium | Quick check |
| **Nightly** | Schedule | 15-20 min | All (3) | Regression |
| **PR Checks** | PR | 3-4 min | Chromium | Code quality |
| **Manual** | Manual | Varies | Choice | Custom runs |

---

**Need help? Check the [main README](../README.md) or open an issue!**