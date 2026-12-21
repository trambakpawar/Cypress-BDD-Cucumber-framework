# CypressBDD

![Cypress](https://img.shields.io/badge/Cypress-Testing-green)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![Cucumber](https://img.shields.io/badge/Cucumber-BDD-brightgreen)

A reusable end-to-end automation framework built with **Cypress**, **TypeScript**,
and **Gherkin/Cucumber**. It supports UI, API, and smoke testing with environment
configuration, the Page Object Model, Cucumber reporting, and GitHub Actions CI.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Reporting](#reporting)
- [Code Quality](#code-quality)
- [CI/CD](#cicd)
- [Troubleshooting](#troubleshooting)
- [Documentation](#documentation)

## Technology Stack

| Component            | Technology                                |
| -------------------- | ----------------------------------------- |
| Automation           | Cypress                                   |
| Programming          | TypeScript                                |
| BDD                  | Cucumber / Gherkin                        |
| Cucumber integration | `@badeball/cypress-cucumber-preprocessor` |
| Bundler              | esbuild                                   |
| Test architecture    | Page Object Model                         |
| Test data            | JSON / Faker.js                           |
| Reporting            | Cucumber JSON / HTML                      |
| Code quality         | ESLint / Prettier                         |
| CI/CD                | GitHub Actions                            |
| Environments         | DEV, QA, SIT, UAT                         |

## Project Structure

```text
CypressBDD/
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── ui/
│   │   │   │   ├── login.feature
│   │   │   │   └── dashboard.feature
│   │   │   ├── api/
│   │   │   │   └── users-api.feature
│   │   │   └── smoke/
│   │   │       └── application-smoke.feature
│   │   ├── step-definitions/
│   │   │   ├── ui/
│   │   │   ├── api/
│   │   │   └── common/
│   │   └── support/
│   │       ├── hooks.ts
│   │       └── world.ts
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   └── DashboardPage.ts
│   ├── support/
│   │   ├── commands/
│   │   ├── utilities/
│   │   ├── assertions/
│   │   ├── types/
│   │   ├── commands.ts
│   │   └── e2e.ts
│   └── fixtures/
│       └── testdata.json
├── config/
│   ├── environments/
│   │   ├── dev.json
│   │   ├── qa.json
│   │   ├── sit.json
│   │   └── uat.json
│   ├── env.config.ts
│   └── selectors.config.ts
├── reports/
├── docs/
├── .github/workflows/
├── .cypress-cucumber-preprocessorrc.json
├── cypress.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Prerequisites

- Node.js 20 or newer
- npm
- A browser supported by Cypress
- The application under test, reachable through an environment URL

Verify your Node.js installation:

```bash
node --version
npm --version
```

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd CypressBDD
   ```

2. Install npm dependencies:

   ```bash
   npm install
   ```

3. Install the Cypress binary:

   ```bash
   npx cypress install
   npx cypress verify
   ```

4. Create the local environment file:

   ```bash
   cp .env.example .env
   ```

> [!IMPORTANT]
> Never commit real usernames or passwords. Store credentials in `.env` for local
> runs or in your CI secret store.

## Environment Configuration

Environment URLs are maintained in `config/environments/`:

```json
{
  "baseUrl": "http://localhost:3000",
  "apiBaseUrl": "http://localhost:3000/api"
}
```

Configure credentials in `.env` using the environment prefix:

```dotenv
DEV_USERNAME=test-user
DEV_PASSWORD=test-password
QA_USERNAME=test-user
QA_PASSWORD=test-password
SIT_USERNAME=test-user
SIT_PASSWORD=test-password
UAT_USERNAME=test-user
UAT_PASSWORD=test-password
```

The framework reads the `environment` Cypress parameter and loads the matching
JSON file. If no environment is supplied, Cypress defaults to `qa`.

## Running Tests

### Open Cypress Test Runner

```bash
npm run cy:dev:open
npm run cy:qa:open
npm run cy:sit:open
npm run cy:uat:open
```

### Run Tests by Environment

```bash
npm run cy:dev
npm run cy:qa
npm run cy:sit
npm run cy:uat
```

### Run Tagged Tests

```bash
npm run cy:smoke
npm run cy:regression
```

### Run Direct Cypress Commands

```bash
npx cypress run --env environment=qa
npx cypress run --env environment=qa,tags=@smoke
npx cypress run --env environment=qa --spec "cypress/e2e/features/api/**/*.feature"
npx cypress run --browser chrome --env environment=dev
```

## Static Validation

```bash
npm run typecheck
npm run lint
npm run format:check
```

> [!NOTE]
> Replace the environment URLs with the actual application endpoints before
> executing tests.

## Writing Tests

### Feature File

Place Gherkin scenarios in `cypress/e2e/features/`:

```gherkin
@smoke
Feature: Login

  Scenario: Sign in with valid credentials
    Given the login page is open
    When I sign in with valid credentials
    Then I should be redirected to the dashboard
```

### Step Definition

Place implementations in `cypress/e2e/step-definitions/`:

```typescript
import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";

Given("the login page is open", () => {
  cy.visit("/login");
});

When("I sign in with valid credentials", () => {
  cy.get('[data-cy="username"]').type("test-user");
  cy.get('[data-cy="password"]').type("test-password");
  cy.get('[data-cy="login-submit"]').click();
});

Then("I should be redirected to the dashboard", () => {
  cy.location("pathname").should("include", "/dashboard");
});
```

Use Page Object classes for reusable UI interactions and keep feature steps
focused on behavior.

## Reporting

Cucumber JSON reporting is configured in
[`.cypress-cucumber-preprocessorrc.json`](./.cypress-cucumber-preprocessorrc.json).

After a run, output is written to:

```text
reports/cucumber-report.json
reports/screenshots/
reports/videos/
```

The framework can be extended with a Cucumber HTML or Allure reporter. Detailed
guidance is available in [`docs/reporting.md`](./docs/reporting.md).

## Code Quality

Run the available quality commands:

```bash
npm run lint
npm run format
```

Recommended checks before committing:

```bash
npm run lint
npx tsc --noEmit
npm run format
```

## CI/CD

GitHub Actions workflows are located in [`.github/workflows/`](./.github/workflows/).

- `cypress-bdd.yml` runs Cypress tests for pushes, pull requests, and manual runs.
- `scheduled-regression.yml` runs scheduled regression coverage.

Configure environment secrets in:

```text
GitHub repository → Settings → Secrets and variables → Actions
```

Example secret names:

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

## Troubleshooting

### Cypress binary missing

```bash
npx cypress install
npx cypress verify
```

### Cannot connect to the application

1. Start or deploy the application.
2. Verify `baseUrl` in `config/environments/<environment>.json`.
3. Confirm the URL is accessible from the machine running Cypress.

### Step definitions are not found

Verify that the feature imports match step text exactly and that
`.cypress-cucumber-preprocessorrc.json` includes:

```json
{
  "stepDefinitions": ["cypress/e2e/step-definitions/**/*.ts"]
}
```

### TypeScript compilation errors

```bash
npx tsc --noEmit
```

## Documentation

- [Installation](./docs/installation.md)
- [Framework Architecture](./docs/framework-architecture.md)
- [Writing Feature Files](./docs/writing-feature-files.md)
- [Step Definitions](./docs/step-definitions.md)
- [Reporting](./docs/reporting.md)
- [CI/CD](./docs/ci-cd.md)
