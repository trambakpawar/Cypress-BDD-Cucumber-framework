# CI/CD

The `cypress-bdd.yml` workflow runs on pushes, pull requests, and manual
dispatch. The manual run supports selecting DEV, QA, SIT, or UAT. Configure
non-local URLs in `config/environments/` and store any credentials in GitHub
Actions secrets; never commit secrets.

The `scheduled-regression.yml` workflow runs the QA suite weekly. Both workflows
publish Cucumber JSON and HTML reports as artifacts, including when tests fail.
