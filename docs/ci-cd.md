# CI/CD guide

This project includes GitHub Actions workflows for normal test runs and
scheduled regression runs.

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
