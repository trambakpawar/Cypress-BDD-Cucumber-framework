import { Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { ApiUtils } from "../../../support/utilities/api.utils";

type UsersResponse = {
  users?: unknown[];
};

When("I request the users collection", () => {
  ApiUtils.get<UsersResponse>(ApiUtils.getUsersUrl()).as("usersResponse");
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
