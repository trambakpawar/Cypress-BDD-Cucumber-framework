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
