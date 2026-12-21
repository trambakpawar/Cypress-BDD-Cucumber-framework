# Step definitions and page objects

Import `Given`, `When`, and `Then` from
`@badeball/cypress-cucumber-preprocessor`. Put UI steps in `step-definitions/ui`,
API steps in `step-definitions/api`, and cross-cutting steps in `common`.

Keep step bodies small: delegate UI behavior to a class in `cypress/pages/`,
and keep API requests close to their API steps. Use Cypress fixtures for
non-sensitive test data only. Do not store credentials in the repository.
