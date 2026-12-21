# CI/CD guide

This project includes GitHub Actions workflows for normal test runs and
scheduled regression runs.

## CI execution architecture

```mermaid
flowchart LR
    A[Push / PR / Schedule / Manual] --> B[GitHub Actions]
    B --> C[Checkout]
    C --> D[Node.js setup]
    D --> E[npm ci]
    E --> F[Cypress install]
    F --> G[Type-check]
    G --> H[Lint]
    H --> I[Format check]
    I --> J[Cypress environment matrix]
    J --> K[Cucumber JSON]
    J --> L[Screenshots]
    K --> M[HTML report]
    L --> N[Workflow artifacts]
    M --> N
```

The CI runner supplies selected environment names and repository secrets.
`cypress.config.ts` validates the environment name, loads the matching JSON
configuration, and merges credential variables into Cypress configuration.

## Workflows

### Cypress BDD workflow

File:

```text
.github/workflows/cypress-bdd.yml
```

It runs on:

- Pushes to `main` or `develop`
- Pull requests targeting `main` or `develop`
- Manual workflow dispatch

The workflow:

1. Checks out the repository.
2. Installs Node.js.
3. Runs `npm ci`.
4. Installs the Cypress binary.
5. Runs type-check, lint, and formatting checks.
6. Runs Cypress tests for the selected environment matrix.
7. Generates an HTML report when JSON exists.
8. Uploads reports and screenshots as artifacts.

### Scheduled regression workflow

File:

```text
.github/workflows/scheduled-regression.yml
```

It runs regression tests according to the configured schedule or manual
dispatch.

## Configure GitHub secrets

Open:

```text
Repository → Settings → Secrets and variables → Actions
```

Add:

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

Secrets are read by workflows and supplied to Cypress through environment
variables. Never put secret values into YAML or JSON files.

Secrets can also be created from a terminal with GitHub CLI:

```bash
gh secret set QA_USERNAME
gh secret set QA_PASSWORD
```

GitHub CLI prompts for each secret value. Never pass passwords as visible
command-line arguments or commit them to the repository.

## Run workflows from GitHub CLI

List workflows:

```bash
gh workflow list
```

View a workflow:

```bash
gh workflow view "Cypress BDD Automation"
```

Start a workflow:

```bash
gh workflow run "Cypress BDD Automation" --ref main
```

Check workflow runs:

```bash
gh run list
gh run watch
```

## Choose an environment

Local environment:

```bash
npm run cy:dev
npm run cy:qa
npm run cy:sit
npm run cy:uat
```

CI environment:

```bash
npx cypress run --env environment=qa
```

Update `config/environments/<environment>.json` with CI-reachable application
URLs before running in GitHub Actions.

## Download reports

After a workflow run:

1. Open the workflow run.
2. Scroll to **Artifacts**.
3. Download the report artifact.
4. Extract it and open `reports/html/index.html`.

## CI prerequisites

The target application must be reachable from GitHub-hosted runners. For private
applications, use a self-hosted runner or an approved network/VPN configuration.

Do not place credentials directly in workflow YAML files.

## Execution strategy

### Pull request and branch validation

The `cypress-bdd.yml` workflow runs for pushes and pull requests targeting
`main` or `develop`. It uses an environment matrix for DEV, QA, SIT, and UAT.
The matrix uses `fail-fast: false`, so one environment failure does not prevent
results from the remaining environments.

Recommended scope by change:

| Change                                  | Minimum validation                                      |
| --------------------------------------- | ------------------------------------------------------- |
| Documentation only                      | Formatting check                                        |
| Shared utility or step definition       | Type-check, lint, formatting, and a focused smoke suite |
| Page object or selector                 | Affected UI feature plus smoke coverage                 |
| Environment or credential configuration | Static checks and selected environment smoke tests      |
| Cypress or Cucumber dependency          | Static checks, smoke suite, and regression suite        |

### Scheduled regression

The `scheduled-regression.yml` workflow runs QA, SIT, and UAT regression suites
for scenarios tagged `@regression`. It is scheduled for weekdays at 18:00 UTC
and can also be run manually.

### Failure handling

- Run static checks before browser execution.
- Use Cypress run-mode retries to absorb transient failures.
- Generate the HTML report even when the test step fails.
- Upload reports and screenshots even when a matrix environment fails.
- Investigate retry-only failures rather than increasing retries indefinitely.

## Trade-off analysis

| Choice                               | Benefit                                     | Cost or risk                                            | Mitigation                                                  |
| ------------------------------------ | ------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------- |
| Four environment matrix              | Broad regression coverage                   | More runner time and external dependencies              | Separate smoke scope from scheduled regression              |
| `fail-fast: false`                   | Preserves all environment evidence          | Can consume runner capacity after known failure         | Monitor duration and matrix stability                       |
| Run Cypress in GitHub-hosted runners | Low setup and good isolation                | Public networks cannot reach private environments       | Use an approved self-hosted runner or network route         |
| Store credentials as GitHub secrets  | Keeps passwords out of source control       | Secret names or values can drift                        | Define a secret checklist for all four environments         |
| Upload reports as artifacts          | Preserves evidence without repository files | Storage and download cost                               | Retain artifacts for 14 days and avoid unnecessary videos   |
| Scheduled weekdays                   | Detects drift outside developer activity    | Runs continue despite stale applications or credentials | Alert owners and pause suites after repeated stale failures |

## Maintenance strategy

- Review workflow Node and Cypress versions together.
- Keep environment matrix entries synchronized with `config/environments/`.
- Keep secret names synchronized with `cypress.config.ts`.
- Use pinned action major versions and review new action releases.
- Limit artifact retention and remove obsolete report or video paths.
- Add a matrix environment only when its target can be reached reliably.
- Review CI duration and runner cost when suites or retry counts grow.
