import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("the application is open", () => {
  cy.visit("/");
});

Then("the page should have a title", () => {
  cy.title().should("not.be.empty");
});
