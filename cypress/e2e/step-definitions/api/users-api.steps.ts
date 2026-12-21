import { Then, When } from "@badeball/cypress-cucumber-preprocessor";

type UsersResponse = {
  users?: unknown[];
};

When("I request the users collection", () => {
  cy.request<UsersResponse>({
    method: "GET",
    url: `${Cypress.expose("apiBaseUrl")}/users`,
  }).as("usersResponse");
});

Then("the API response status should be {int}", (status: number) => {
  cy.get<Cypress.Response<UsersResponse>>("@usersResponse")
    .its("status")
    .should("eq", status);
});

Then("the response should contain a users collection", () => {
  cy.get<Cypress.Response<UsersResponse>>("@usersResponse")
    .its("body.users")
    .should("be.an", "array");
});
