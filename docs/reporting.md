# Test reporting

The framework produces Cucumber JSON and HTML reports.

## Cucumber JSON report

The Cucumber preprocessor settings are in
[`.cypress-cucumber-preprocessorrc.json`](../.cypress-cucumber-preprocessorrc.json).

After a run, the JSON report is written to:

```text
reports/cucumber-report.json
```

The report contains scenario names, steps, status, duration, and failure details.

## HTML report

Generate the HTML report after a run:

```bash
npm run report:html
```

Open:

```text
reports/html/index.html
```

The HTML generator reads JSON reports from `reports/` and writes the output to
`reports/html/`.

## Screenshots

Screenshots are enabled on test failure and stored in:

```text
reports/screenshots/
```

The screenshot setting is configured in `cypress.config.ts`.

## Videos

Video recording is disabled by default. To enable it:

```typescript
video: true,
videosFolder: "reports/videos",
```

Enable video only when needed because it increases run time and storage usage.

## Report workflow in CI

GitHub Actions workflows:

- Run the Cypress tests.
- Generate the HTML report when JSON output exists.
- Upload `reports/`, screenshots, and HTML reports as artifacts.

Artifacts are available in the workflow run under **Artifacts**.

## Keep reports out of Git

Generated report files are excluded by `.gitignore`. Do not commit test
screenshots or reports unless the team has an intentional repository policy for
storing them.

## Architecture and evidence flow

```mermaid
flowchart LR
    A[Cypress Scenario] --> B[Cucumber Preprocessor]
    B --> C[JSON Result]
    A --> D[Failure Screenshot]
    C --> E[HTML Generator]
    E --> F[HTML Report]
    C --> G[Local or CI Evidence]
    D --> G
    F --> G
```

- JSON is the machine-readable source for HTML generation.
- Screenshots provide visual evidence for failed browser scenarios.
- HTML provides human-readable scenario and step status.
- Video is disabled because it increases runtime and artifact storage cost.

## CI evidence strategy

Both GitHub Actions workflows:

1. Run Cypress and create Cucumber JSON.
2. Generate an HTML report when JSON exists.
3. Upload reports and screenshots even if tests fail.
4. Retain uploaded artifacts for 14 days.

When reports do not appear, verify that:

- The test run wrote `reports/cucumber-report.json`.
- The environment is listed in `.gitignore`.
- The report generator found JSON input.
- The workflow upload step still ran with `if: always()`.

## Maintenance

- Do not add generated reports to Git unless an intentional evidence policy
  requires versioned baselines.
- Retain only the evidence needed for diagnosis and audit.
- Use stable scenario names and steps so report diffs remain useful.
- Review HTML generator dependencies with the rest of the JavaScript toolchain.
