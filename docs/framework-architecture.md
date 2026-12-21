# Framework architecture

- `cypress/e2e/features/`: Gherkin scenarios grouped by UI, API, and smoke test.
- `cypress/e2e/step-definitions/`: Cucumber step implementations, organized by
  feature area.
- `cypress/e2e/support/`: scenario hooks and the custom Cucumber world.
- `cypress/pages/`: Page Object Model classes for reusable UI interactions.
- `cypress/support/`: Cypress commands, assertions, utilities, and types.
- `config/environments/`: environment-specific application and API URLs.
- `config/selectors.config.ts`: shared UI selectors.
- `reports/`: generated Cucumber JSON, HTML reports, screenshots, and videos.

Cypress reads `TEST_ENV` to load a matching environment JSON file. The
Cucumber preprocessor discovers feature files and bundles their TypeScript step
definitions with esbuild.
