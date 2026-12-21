# Writing feature files

Place `.feature` files under `cypress/e2e/features/` and organize them by
feature area. Use `Feature`, `Scenario`, and Given/When/Then steps to describe
observable behavior rather than implementation details.

```gherkin
Feature: Search
  Scenario: Find a product by name
    Given the application is open
    When I search for "sample product"
    Then matching products should be shown
```

Implement reusable steps in the matching directory under
`cypress/e2e/step-definitions/`. Add selectors to `config/selectors.config.ts`
and keep UI interactions in a page object.
