# CypressBDD Test Automation Framework

[![Cypress](https://img.shields.io/badge/Cypress-16.6.0-green)](https://www.cypress.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)](https://www.typescriptlang.org/)
[![Cucumber](https://img.shields.io/badge/Cucumber-BDD-brightgreen)](https://cucumber.io/)

This project is an automation framework for testing web applications and APIs.
Tests are written in simple English using Gherkin and executed through Cypress.

It supports:

- Web UI testing
- API testing
- BDD/Cucumber test scenarios
- DEV, QA, SIT, and UAT environments
- Page Object Model design
- Cucumber JSON and HTML reports
- GitHub Actions CI/CD
- TypeScript, ESLint, and Prettier

## Contents

1. [What is this framework?](#what-is-this-framework)
2. [Tools used](#tools-used)
3. [Before you start](#before-you-start)
4. [Install Git and GitHub CLI](#install-git-and-github-cli)
5. [Install the framework](#install-the-framework)
6. [Configure an environment](#configure-an-environment)
7. [Run the tests](#run-the-tests)
8. [Run tests in Cypress UI](#run-tests-in-cypress-ui)
9. [Understand the project folders](#understand-the-project-folders)
10. [Add a test case](#add-a-test-case)
11. [View test reports](#view-test-reports)
12. [Check code quality](#check-code-quality)
13. [Work with Git and GitHub](#work-with-git-and-github)
14. [Use GitHub Actions](#use-github-actions)
15. [Common problems](#common-problems)

## What is this framework?

The framework separates test cases from automation code:

| Area              | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| Feature files     | Describe what a user or API should do in simple Gherkin text |
| Step definitions  | Connect Gherkin steps to Cypress automation code             |
| Page objects      | Store reusable UI actions such as clicking and entering text |
| Environment files | Store application and API URLs for each test environment     |
| Fixtures          | Store non-sensitive test data                                |
| Reports           | Show passed and failed test scenarios                        |

For example:

```gherkin
Given I navigate to the application login page
When I enter valid username
When I enter valid password
And I click on the login button
Then I should be redirected to the dashboard
```

## Tools used

| Tool              | Use                                         |
| ----------------- | ------------------------------------------- |
| Cypress           | Runs browser and API tests                  |
| TypeScript        | Provides application and test type checking |
| Cucumber          | Defines readable BDD test scenarios         |
| esbuild           | Compiles feature and TypeScript files       |
| Page Object Model | Organizes reusable UI automation            |
| ESLint            | Finds TypeScript code problems              |
| Prettier          | Formats source files consistently           |
| GitHub Actions    | Runs tests automatically in CI/CD           |

## Before you start

Install these tools:

1. **Node.js 20 or newer**
   - Download it from <https://nodejs.org/>
   - The LTS version is recommended.
2. **npm**
   - npm is installed with Node.js.
3. **A supported browser**
   - Chrome or Electron is recommended for the first run.
4. **Visual Studio Code**, optional but recommended
5. **Git**, required to clone and update the repository

Open a terminal and confirm the tools are available:

```bash
node --version
npm --version
```

Both commands should print a version number.

## Install Git and GitHub CLI

### Install Git

Git is required to download and manage the repository.

macOS:

```bash
brew install git
```

If Homebrew is not installed, use the macOS Git installer or install Xcode
Command Line Tools:

```bash
xcode-select --install
```

Ubuntu/Debian Linux:

```bash
sudo apt update
sudo apt install git
```

Windows:

1. Download Git from <https://git-scm.com/download/win>.
2. Run the installer and keep the default options.
3. Open **Git Bash** or a new Command Prompt.

Verify Git:

```bash
git --version
```

Configure your Git identity once:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Use the same email associated with your GitHub account.

### Optional: Install GitHub CLI

GitHub CLI provides commands for cloning repositories, signing in, creating
pull requests, and viewing workflows.

macOS:

```bash
brew install gh
```

Ubuntu/Debian Linux:

```bash
sudo apt update
sudo apt install gh
```

Windows:

```powershell
winget install --id GitHub.cli
```

Sign in to GitHub:

```bash
gh auth login
```

Follow the browser or device-login prompts. Verify authentication:

```bash
gh auth status
```

## Install the framework

### 1. Download or clone the project

If it is not already on your computer:

```bash
git clone https://github.com/trambak1912/CypressBDD.git
cd CypressBDD
```

You can also clone with GitHub CLI:

```bash
gh repo clone trambak1912/CypressBDD
cd CypressBDD
```

### 2. Install project dependencies

```bash
npm install
```

This downloads Cypress, Cucumber, TypeScript, reporting tools, and other packages
listed in `package.json`.

### 3. Install the Cypress application

```bash
npx cypress install
npx cypress verify
```

If verification succeeds, Cypress is ready to run.

### 4. Create the local environment file

macOS or Linux:

```bash
cp .env.example .env
```

Windows Command Prompt:

```bat
copy .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Never commit `.env` or real passwords to Git.

## Configure an environment

### 1. Configure application URLs

Open the file for the environment you will test:

```text
config/environments/dev.json
config/environments/qa.json
config/environments/sit.json
config/environments/uat.json
```

Each file contains:

```json
{
  "environment": "QA",
  "baseUrl": "https://qa.example.com",
  "apiBaseUrl": "https://qa-api.example.com"
}
```

Update `baseUrl` and `apiBaseUrl` with the real URLs for that environment.
Do not use the example URLs as real test targets.

### 2. Configure login credentials

Open `.env` and enter the credentials for the required environment:

```dotenv
DEV_USERNAME=
DEV_PASSWORD=

QA_USERNAME=
QA_PASSWORD=

SIT_USERNAME=
SIT_PASSWORD=

UAT_USERNAME=
UAT_PASSWORD=
```

Example:

```dotenv
QA_USERNAME=test-user@example.com
QA_PASSWORD=your-test-password
```

Use test credentials only. Do not use production accounts or commit passwords.

### 3. Update selectors

The framework currently uses `data-cy` selectors in
[`config/selectors.config.ts`](./config/selectors.config.ts).

Update them only when the application HTML or element attributes change:

```typescript
export const selectors = {
  login: {
    username: '[data-cy="username"]',
    password: '[data-cy="password"]',
    loginButton: '[data-cy="login-submit"]',
  },
};
```

The application should expose matching attributes:

```html
<input data-cy="username" />
<input data-cy="password" />
<button data-cy="login-submit">Login</button>
```

## Run the tests

Before running UI tests, start or deploy the application and confirm that
`baseUrl` is correct.

### Run tests against a specific environment

```bash
npm run cy:dev
npm run cy:qa
npm run cy:sit
npm run cy:uat
```

If no environment is specified in Cypress, the framework defaults to QA.

### Run smoke tests

```bash
npm run cy:smoke
```

Smoke tests contain the `@smoke` tag.

### Run regression tests

```bash
npm run cy:regression
```

Regression tests contain the `@regression` tag.

### Run the default test suite

```bash
npm test
```

This currently runs the QA environment.

### Run one feature file

Use the exact file path:

```bash
npx cypress run --env environment=qa --spec "cypress/e2e/features/ui/login.feature"
```

Run all API features:

```bash
npx cypress run --env environment=qa --spec "cypress/e2e/features/api/**/*.feature"
```

Run with a specific browser:

```bash
npx cypress run --browser chrome --env environment=qa
```

Available browser names vary by computer. Electron is available by default.

## Run tests in Cypress UI

Open Cypress interactively:

```bash
npm run cy:qa:open
```

Other available commands:

```bash
npm run cy:dev:open
npm run cy:sit:open
npm run cy:uat:open
```

In the Cypress window:

1. Select **E2E Testing**.
2. Choose a browser.
3. Select a `.feature` file.
4. Watch the scenario run step by step.

Interactive mode is useful for learning, debugging selectors, and checking the
application behavior.

## Understand the project folders

```text
CypressBDD/
├── cypress/
│   ├── e2e/
│   │   ├── features/              Test scenarios in Gherkin
│   │   ├── step-definitions/      Automation for each Gherkin step
│   │   └── support/               Hooks and shared scenario setup
│   ├── fixtures/                  Non-sensitive JSON test data
│   ├── pages/                     Page Object Model classes
│   └── support/                   Custom Cypress commands and utilities
├── config/
│   ├── environments/              DEV, QA, SIT, and UAT settings
│   ├── env.config.ts              Environment configuration loader
│   └── selectors.config.ts        Shared UI selectors
├── docs/                           Detailed framework documentation
├── reports/                       Generated test reports
├── scripts/generate-report.cjs    Creates the HTML report
├── cypress.config.ts              Cypress and Cucumber configuration
├── package.json                   Scripts and dependencies
└── tsconfig.json                  TypeScript settings
```

## Add a test case

### 1. Add a feature scenario

Create or edit a file under `cypress/e2e/features/`.

Example:

```gherkin
@smoke
Feature: Login

  Scenario: Open the login page
    Given I navigate to the application login page
    Then I should see the username field
    And I should see the password field
    And I should see the login button
```

Use complete, readable steps. Avoid implementation details in feature files.

### 2. Add or reuse a step definition

For UI steps, place the implementation under:

```text
cypress/e2e/step-definitions/ui/
```

For API steps:

```text
cypress/e2e/step-definitions/api/
```

For steps shared by multiple feature areas:

```text
cypress/e2e/step-definitions/common/
```

Example:

```typescript
import { Then } from "@badeball/cypress-cucumber-preprocessor";

Then("I should see the username field", () => {
  cy.get('[data-cy="username"]').should("be.visible");
});
```

### 3. Use a page object for UI actions

Page object classes are stored in `cypress/pages/`. Existing login actions are
implemented in [`cypress/pages/LoginPage.ts`](./cypress/pages/LoginPage.ts).

Page objects should contain UI behavior, while feature files should describe
business behavior.

### 4. Run the new scenario

```bash
npx cypress run --env environment=qa --spec "path/to/your.feature"
npm run cy:smoke
```

## View test reports

Cucumber JSON reporting is configured in
[`.cypress-cucumber-preprocessorrc.json`](./.cypress-cucumber-preprocessorrc.json).

After a test run:

```text
reports/cucumber-report.json
reports/screenshots/
```

Failed test screenshots are saved in `reports/screenshots/`.

Generate an HTML report:

```bash
npm run report:html
```

Open the generated report:

```text
reports/html/index.html
```

Video recording is disabled by default in `cypress.config.ts`.

## Check code quality

Check TypeScript types:

```bash
npm run typecheck
```

Check coding rules:

```bash
npm run lint
```

Check formatting:

```bash
npm run format:check
```

Format all supported files:

```bash
npm run format
```

Before committing changes, run:

```bash
npm run typecheck
npm run lint
npm run format:check
```

## Work with Git and GitHub

Check repository status:

```bash
git status
```

Create a branch:

```bash
git switch -c feature/my-test-change
```

Review changes:

```bash
git diff
```

Stage and commit changes:

```bash
git add .
git commit -m "Add Cypress test coverage"
```

Push a branch:

```bash
git push -u origin feature/my-test-change
```

Create a pull request with GitHub CLI:

```bash
gh pr create --base main --head feature/my-test-change --title "Add Cypress test coverage"
```

Update the current branch from GitHub:

```bash
git pull --ff-only origin main
```

Important:

- Never commit `.env`.
- Never commit credentials or test secrets.
- Do not commit `node_modules/` or generated `reports/`.
- Review `git status` before committing.

## Use GitHub Actions

The workflows are under [`.github/workflows/`](./.github/workflows/):

- `cypress-bdd.yml` runs on pushes, pull requests, and manual runs.
- `scheduled-regression.yml` runs scheduled regression tests.

Configure the following repository secrets in GitHub:

```text
DEV_USERNAME
DEV_PASSWORD
QA_USERNAME
QA_PASSWORD
SIT_USERNAME
SIT_PASSWORD
UAT_USERNAME
UAT_PASSWORD
```

Open:

```text
GitHub Repository → Settings → Secrets and variables → Actions
```

GitHub Actions also uploads reports and screenshots as workflow artifacts.

When GitHub CLI is installed, common workflow commands include:

```bash
gh workflow list
gh workflow view "Cypress BDD Automation"
gh workflow run "Cypress BDD Automation" --ref main
gh run list
gh run watch
```

Workflow names are case-sensitive. Replace the workflow name if it differs in
the GitHub Actions tab.

## Common problems

### `npm install` fails

Try:

```bash
node --version
npm --version
npm install
```

Make sure Node.js 20 or newer is installed and that the terminal is inside the
`CypressBDD` project folder.

### Cypress is missing

```bash
npx cypress install
npx cypress verify
```

### The browser cannot connect to the application

Check the following:

1. The application is running.
2. `baseUrl` in `config/environments/<environment>.json` is correct.
3. The URL is reachable from the test machine.
4. A VPN or firewall does not block the application.

### Login credentials are missing

The framework throws an error when a valid login step cannot find the selected
environment password.

Confirm:

1. `.env` exists.
2. The selected environment has a matching username and password.
3. The variable names use the environment prefix:

   ```dotenv
   QA_USERNAME=...
   QA_PASSWORD=...
   ```

### The step definition is not found

Check that:

1. The feature step wording matches the step definition.
2. The step definition file is under `cypress/e2e/step-definitions/`.
3. The Cucumber step definitions glob is still:

   ```json
   ["cypress/e2e/step-definitions/**/*.ts"]
   ```

### TypeScript reports an error

Run:

```bash
npm run typecheck
```

Read the file name and line number from the error, correct the code, and rerun
the command.

## Additional documentation

- [Installation details](./docs/installation.md)
- [Framework architecture](./docs/framework-architecture.md)
- [Writing feature files](./docs/writing-feature-files.md)
- [Writing step definitions](./docs/step-definitions.md)
- [Reporting](./docs/reporting.md)
- [CI/CD](./docs/ci-cd.md)
