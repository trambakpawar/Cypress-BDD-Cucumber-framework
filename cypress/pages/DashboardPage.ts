import { selectors } from "../../config/selectors.config";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  heading(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selectors.dashboard.heading);
  }
}
