export const expectVisible = (
  element: Cypress.Chainable<JQuery<HTMLElement>>,
): void => {
  element.should("be.visible");
};
