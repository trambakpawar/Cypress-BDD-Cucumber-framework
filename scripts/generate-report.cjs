const reporter = require("multiple-cucumber-html-reporter");

reporter.generate({
  jsonDir: "reports/cucumber",
  reportPath: "reports/html",
  reportName: "CypressBDD Cucumber Report",
  pageTitle: "CypressBDD Test Results",
  displayDuration: true,
  metadata: {
    browser: {
      name: "configured Cypress browser",
      version: "configured at runtime",
    },
    device: "Test runner",
    platform: {
      name: process.platform,
      version: process.version,
    },
  },
});
