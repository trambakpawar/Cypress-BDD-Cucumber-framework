# Reporting

The Cucumber preprocessor writes JSON to `reports/cucumber/results.json`.
Generate a browsable HTML report after a test run with:

```bash
npm run report:html
```

The report is written under `reports/html/`. Screenshots are saved to
`reports/screenshots/`; test videos are disabled by default and can be enabled in
`cypress.config.ts`. Generated report files are ignored by Git.
