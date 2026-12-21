import BasePage from './BasePage';

import { selectors } from '../../config/selectors.config';

class LoginPage extends BasePage {

  visitLoginPage() {
    this.visit('/login');
  }

  enterUsername(username: string) {
    this.enterText(
      selectors.login.username,
      username
    );
  }

  enterPassword(password: string) {
    cy.get(selectors.login.password)
      .clear()
      .type(password, { log: false });
  }

  clickLoginButton() {
    this.click(selectors.login.loginButton);
  }

  verifyDashboard() {
    cy.url().should('include', '/dashboard');
  }

  verifyDashboardTitle() {
    cy.get(selectors.dashboard.title)
      .should('be.visible');
  }
}

export default new LoginPage();