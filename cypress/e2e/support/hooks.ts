import { Before, After } from "@badeball/cypress-cucumber-preprocessor";

Before(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

After(() => {
  cy.window({ log: false }).then((window) => {
    window.sessionStorage.clear();
  });
});
