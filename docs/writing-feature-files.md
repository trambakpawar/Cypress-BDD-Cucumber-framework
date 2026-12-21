# Writing feature files

Feature files describe test behavior in plain Gherkin language.

## Where to create feature files

Place files in:

```text
cypress/e2e/features/ui/
cypress/e2e/features/api/
cypress/e2e/features/smoke/
```

Use the `.feature` extension.

## Basic structure

```gherkin
@smoke
Feature: Login

  Scenario: Open the login page
    Given I navigate to the application login page
    Then I should see the username field
    And I should see the password field
```

## Gherkin keywords

| Keyword      | Purpose                                |
| ------------ | -------------------------------------- |
| `Feature`    | Describes the test area                |
| `Scenario`   | Defines one test case                  |
| `Background` | Runs shared steps before each scenario |
| `Given`      | Sets the starting state                |
| `When`       | Performs an action                     |
| `Then`       | Checks an expected result              |
| `And`        | Continues the previous step type       |

## Tags

Tags control test selection:

```gherkin
@smoke
Scenario: Check application login
```

Run it with:

```bash
npx cypress run --env environment=qa,tags=@smoke
```

The framework provides:

```bash
npm run cy:smoke
npm run cy:regression
```

## Complete login example

```gherkin
Feature: Application Login

  As an application user
  I want to log in
  So that I can access the dashboard

  @smoke @regression
  Scenario: Successful login
    Given I navigate to the application login page
    When I enter valid username
    And I enter valid password
    And I click on the login button
    Then I should be redirected to the dashboard
```

## Good practices

- Describe behavior rather than implementation.
- Keep scenarios short and independent.
- Do not store passwords directly in feature files.
- Reuse existing step text when the behavior is the same.
- Put reusable UI selectors in `config/selectors.config.ts`.
- Put reusable UI actions in `cypress/pages/`.
