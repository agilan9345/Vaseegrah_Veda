const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber-report.json',
  output: 'reports/dashboard-report.html',
  reportSuiteAsScenarios: true,
  launchReport: true,

  metadata: {
    "App Name": "E-Commerce Website",
    "Test Environment": "QA",
    "Browser": "Chrome",
    "Platform": "Windows",
    "Executed By": "Playwright + Cucumber"
  }
};

reporter.generate(options);