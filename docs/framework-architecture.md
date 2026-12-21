# Framework architecture

This framework separates test descriptions, automation code, environment
settings, and reporting.

## Architecture diagrams

### High-level architecture

```mermaid
flowchart LR
    A[Developer or CI] --> B[Cypress Runner]
    B --> C[Cucumber Preprocessor]
    C --> D[Feature Files]
    C --> E[Step Definitions]
    E --> F[Page Objects and Utilities]
    F --> G[Browser / UI]
    F --> H[API / HTTP]
    B --> I[Environment JSON]
    B --> J[Secrets and .env]
    B --> K[Cucumber JSON and HTML Reports]
```

### Low-level architecture

```mermaid
sequenceDiagram
    participant CLI as Cypress CLI
    participant CFG as cypress.config.ts
    participant ENV as env.config.ts
    participant CU as Cucumber
    participant SD as Step Definitions
    participant APP as Target
    participant REP as Reports

    CLI->>CFG: environment and tags
    CFG->>ENV: Load selected environment
    ENV-->>CFG: baseUrl and apiBaseUrl
    CFG->>CFG: Load runtime credentials
    CFG->>CU: Discover and compile features
    CU->>SD: Bind Gherkin steps
    SD->>APP: Cypress UI or HTTP command
    APP-->>SD: DOM or response
    SD-->>CU: Assertion result
    CU->>REP: Cucumber JSON
```

### Execution strategy

```mermaid
flowchart LR
    A[Local Feedback] --> B[Pull Request]
    B --> C[Scheduled Regression]
    C --> D[HTML and JSON Evidence]
    D --> E[Review and Remediation]
    E -->|Improve| A
```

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

## Framework design

### Responsibility boundaries

| Component        | Owns                                                   | Does not own                     |
| ---------------- | ------------------------------------------------------ | -------------------------------- |
| Feature files    | Business behavior and acceptance criteria              | Cypress implementation details   |
| Step definitions | Gherkin-to-code binding                                | Large reusable UI/API workflows  |
| Page objects     | Page selectors and UI actions                          | Credential or environment lookup |
| Utilities        | Reusable API, environment, and assertion behavior      | Scenario state                   |
| Hooks            | Scenario setup and cleanup                             | Product assertions               |
| Cypress config   | Runner, bundling, retries, and reporting               | Test scenarios                   |
| CI workflows     | Static checks, environments, scheduling, and artifacts | Test implementation              |

### Design principles

- Feature files describe behavior rather than implementation.
- UI behavior is reused through page objects.
- API requests are reused through typed utilities.
- Environment URLs and secrets are isolated from scenario code.
- Cypress test isolation is enabled.
- Failures generate screenshots and report evidence.
- Shared setup stays explicit and small.

### State and isolation

Cypress isolation creates a clean test state between tests. Persistent browser
or application state must be created explicitly and cleaned up when the scenario
ends. Fixtures should contain non-sensitive, deterministic test data.

## Architecture Decision Records

### ADR-001: Use Cypress with Cucumber

- **Status:** Accepted
- **Context:** The framework needs browser/API automation with
  business-readable scenarios.
- **Decision:** Use Cypress with the Cucumber preprocessor and esbuild.
- **Consequences:** Gherkin scenarios are readable, but step expressions and
  preprocessing require deliberate naming and maintenance.

### ADR-002: Use TypeScript

- **Status:** Accepted
- **Context:** Automation spans Cypress APIs, configuration, page objects, and
  shared utilities.
- **Decision:** Use TypeScript with compile-time checks and typed API responses.
- **Consequences:** Development receives stronger IDE and type feedback at the
  cost of additional compiler configuration.

### ADR-003: Use Page Objects for UI automation

- **Status:** Accepted
- **Context:** Repeated UI selectors and workflows can become brittle.
- **Decision:** Centralize reusable page structure and UI actions in
  `cypress/pages/`.
- **Consequences:** UI behavior is easier to reuse, but page objects must remain
  focused and must not contain scenario assertions or environment credentials.

### ADR-004: Separate environments and secrets

- **Status:** Accepted
- **Context:** The framework runs against DEV, QA, SIT, and UAT.
- **Decision:** Store public URLs in JSON environment files and credentials in
  `.env` locally or GitHub secrets in CI.
- **Consequences:** Secrets stay outside source control. CI and local variable
  names must remain synchronized.

### ADR-005: Retain reports and screenshots as evidence

- **Status:** Accepted
- **Context:** Teams need both machine-readable results and human-readable
  diagnostics.
- **Decision:** Generate Cucumber JSON and HTML, and capture screenshots for
  run-mode failures.
- **Consequences:** Reports provide useful evidence but must not be committed
  and should use bounded CI retention.

### Adding an ADR

Use the following structure for a future architectural decision:

```text
Title:
Status: Proposed | Accepted | Superseded
Context:
Decision:
Consequences:
Alternatives considered:
```

## Trade-off analysis

| Decision              | Benefit                             | Cost or risk                                  | Mitigation                                                    |
| --------------------- | ----------------------------------- | --------------------------------------------- | ------------------------------------------------------------- |
| Cypress runner        | Strong browser and API debugging    | Runner-specific APIs and browser constraints  | Use stable Cypress APIs and validate supported browsers in CI |
| Cucumber              | Readable acceptance behavior        | Additional preprocessing and step maintenance | Keep a single glossary and focused step files                 |
| Page Objects          | Reusable selectors and UI workflows | Over-abstraction can hide behavior            | Use small methods and stable domain concepts                  |
| JSON environments     | Explicit, reviewable URLs           | Configuration can drift                       | Document owners and validate reachability                     |
| Environment variables | Prevents source-control secrets     | Names can drift locally and in CI             | Document required variables and fail clearly                  |
| Environment matrices  | Broad environment coverage          | Longer runs and external dependencies         | Use smoke and regression tags for scope                       |
| Cypress retries       | Absorbs known transient failures    | Can hide real instability                     | Track retry-only failures and limit retries                   |
| HTML reporting        | Human-readable evidence             | Generated storage and processing cost         | Keep artifacts uncommitted and retain them briefly            |

## Coding standards

- Use PascalCase for classes and camelCase for variables and methods.
- Use kebab-case or domain names for feature files.
- Keep feature steps behavior-focused.
- Reuse page objects for UI actions and `ApiUtils` for API requests.
- Prefer retryable `should` assertions over fixed waits.
- Use stable `data-cy` or `data-testid` selectors.
- Never log, commit, or screenshot credentials.
- Type API responses instead of treating all response bodies as `unknown`.
- Run type-check, lint, formatting, smoke tests, and focused feature tests.

## Maintenance strategy

### Dependencies

Update dependencies in small, compatible groups. After a change, run:

```bash
npm ci
npm run typecheck
npm run lint
npm run format:check
npm run cy:smoke
npm run report:html
```

Review Cypress, Cucumber, esbuild, Prettier, ESLint, and TypeScript compatibility
before major upgrades.

### Tests and environments

- Remove or replace tests that no longer represent supported behavior.
- Replace brittle selectors and hard waits.
- Review environment URLs when deployments or DNS names change.
- Rotate credentials through `.env` or GitHub Actions secrets.
- Check target-network access for private applications.

### Reporting

- Keep JSON for automation and HTML for human review.
- Retain CI artifacts for 14 days unless evidence policy changes.
- Do not commit generated reports or screenshots.
- Reassess retries and flaky tests instead of adding retries indefinitely.
