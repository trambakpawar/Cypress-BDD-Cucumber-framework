export default class BasePage {

  visit(path: string = '/') {
    cy.visit(path);
  }

  getElement(selector: string) {
    return cy.get(selector);
  }

  click(selector: string) {
    cy.get(selector).click();
  }

  enterText(selector: string, value: string) {
    cy.get(selector).clear().type(value);
  }

  verifyVisible(selector: string) {
    cy.get(selector).should('be.visible');
  }
}