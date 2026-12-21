# Framework architecture

This framework separates test descriptions, automation code, environment
settings, and reporting.

## Main folders

```text
cypress/
├── e2e/
│   ├── features/              Gherkin test scenarios
│   ├── step-definitions/      Cypress implementations for Gherkin steps
│   └── support/               Scenario hooks and shared setup
├── fixtures/                  Non-sensitive JSON test data
├── pages/                     Page Object Model classes
└── support/                   Cypress commands and reusable utilities

config/
├── environments/              DEV, QA, SIT, and UAT URLs
├── env.config.ts              Loads environment JSON files
└── selectors.config.ts        Reusable UI selectors

reports/                       Cucumber JSON, HTML, and screenshots
scripts/                       Report-generation scripts
.github/workflows/             CI/CD workflows
```

## Execution flow

1. Cypress loads `cypress.config.ts`.
2. The selected environment is read from `--env environment=<name>`.
3. The matching JSON file is loaded from `config/environments/`.
4. Credentials are loaded from `.env` or CI environment variables.
5. Cypress discovers `.feature` files under `cypress/e2e/features/`.
6. Cucumber matches feature steps with files under
   `cypress/e2e/step-definitions/`.
7. UI actions use classes under `cypress/pages/`.
8. Results, screenshots, and reports are written under `reports/`.

## Folder responsibilities

### Feature files

Use `.feature` files for behavior-focused Gherkin scenarios.

### Step definitions

Step definitions connect Gherkin text to Cypress commands. Keep them small and
call reusable page or utility methods when possible.

### Page objects

Page objects represent application screens. They contain selectors and UI
actions such as opening a page, entering text, and clicking buttons.

### Environment configuration

Environment JSON files contain application URLs. `.env` contains credential
values. Secrets should never be committed.

### Reporting

Cucumber JSON is configured in `.cypress-cucumber-preprocessorrc.json`.
Failed-test screenshots are stored in `reports/screenshots/`. HTML reporting is
generated with `npm run report:html`.

## Default environment

The framework uses QA if no `environment` Cypress parameter is supplied.
