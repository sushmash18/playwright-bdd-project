const reporter = require('cucumber-html-reporter');
const path = require('path');

const options = {
  theme: 'bootstrap',
  jsonFile: path.join(process.cwd(), 'reports/cucumber-report/cucumber-report.json'),
  output: path.join(process.cwd(), 'reports/cucumber-report/cucumber-html-report.html'),
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: true,
  metadata: {
    'App Name': 'Practice Software Testing',
    'App URL': 'https://practicesoftwaretesting.com/',
    'Test Environment': process.env.ENV || 'Production',
    'Browser': process.env.BROWSER || 'Chromium',
    'Platform': process.platform,
    'Parallel': 'Scenarios',
    'Executed': new Date().toISOString(),
  },
  failedSummaryReport: true,
};

reporter.generate(options);

console.log('✅ Cucumber HTML Report generated successfully!');
console.log(`📊 Report location: ${options.output}`);