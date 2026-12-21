import "./commands";

import { Before, After } from "@badeball/cypress-cucumber-preprocessor";

Before(() => {
  cy.log("Starting scenario execution");
  cy.log(`Environment: ${Cypress.expose("environment")}`);
});

After(() => {
  cy.log("Scenario execution completed");
});
