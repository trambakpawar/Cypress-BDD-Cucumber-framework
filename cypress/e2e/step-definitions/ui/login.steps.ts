import {
  Given,
  When,
  Then
} from '@badeball/cypress-cucumber-preprocessor';

import LoginPage from '../../../pages/LoginPage';

import { EnvironmentUtils } from
  '../../../support/utilities/environment.utils';

Given(
  'I navigate to the application login page',
  () => {
    LoginPage.visitLoginPage();
  }
);

When(
  'I enter valid username',
  () => {
    LoginPage.enterUsername(
      EnvironmentUtils.getUsername()
    );
  }
);

When(
  'I enter valid password',
  () => {
    LoginPage.enterPassword(
      EnvironmentUtils.getPassword()
    );
  }
);

When(
  'I click on the login button',
  () => {
    LoginPage.clickLoginButton();
  }
);

Then(
  'I should be redirected to the dashboard',
  () => {
    LoginPage.verifyDashboard();
  }
);

Then(
  'I should see the dashboard title',
  () => {
    LoginPage.verifyDashboardTitle();
  }
);

Then(
  'I should see the username field',
  () => {
    cy.get('[data-testid="username"]')
      .should('be.visible');
  }
);

Then(
  'I should see the password field',
  () => {
    cy.get('[data-testid="password"]')
      .should('be.visible');
  }
);

Then(
  'I should see the login button',
  () => {
    cy.get('[data-testid="login-button"]')
      .should('be.visible');
  }
);