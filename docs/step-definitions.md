# Step definitions and page objects

## What is a step definition?

A step definition is TypeScript code that runs when Cucumber matches a Gherkin
step.

Example feature step:

```gherkin
Then I should see the username field
```

Example step definition:

```typescript
import { Then } from "@badeball/cypress-cucumber-preprocessor";

Then("I should see the username field", () => {
  cy.get('[data-cy="username"]').should("be.visible");
});
```

The feature text and step-definition text must match.

## Where to place step definitions

```text
cypress/e2e/step-definitions/ui/       Browser UI steps
cypress/e2e/step-definitions/api/      API steps
cypress/e2e/step-definitions/common/   Shared steps
```

The Cucumber preprocessor discovers TypeScript files through:

```text
cypress/e2e/step-definitions/**/*.ts
```

## Available imports

```typescript
import {
  Given,
  When,
  Then,
  Before,
  After,
} from "@badeball/cypress-cucumber-preprocessor";
```

## UI step example

```typescript
import { When } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../../pages/LoginPage";

When("I enter valid username", () => {
  LoginPage.enterUsername(Cypress.expose("username"));
});
```

The framework also validates environment credentials through
`EnvironmentUtils`.

## API step example

```typescript
import { When } from "@badeball/cypress-cucumber-preprocessor";
import { ApiUtils } from "../../../support/utilities/api.utils";

When("I request the users collection", () => {
  ApiUtils.get(ApiUtils.getUsersUrl()).as("usersResponse");
});
```

## Using Page Objects

Page objects belong in `cypress/pages/`.

An existing example is [`cypress/pages/LoginPage.ts`](../cypress/pages/LoginPage.ts).

Good responsibilities:

- Page Object: selectors, UI interactions, visible screen checks
- Step definition: scenario coordination and page-object calls
- Feature file: business behavior and expected outcomes

Example:

```typescript
LoginPage.enterUsername(username);
LoginPage.enterPassword(password);
LoginPage.clickLoginButton();
LoginPage.verifyDashboard();
```

## Credentials and test data

- Environment credentials belong in `.env`.
- CI credentials belong in GitHub Actions secrets.
- Non-sensitive values may be stored in `cypress/fixtures/testdata.json`.
- Do not type passwords directly into feature or step-definition files.
