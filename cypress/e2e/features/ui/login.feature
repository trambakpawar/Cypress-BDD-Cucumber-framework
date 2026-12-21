Feature: Application Login

  As an application user
  I want to log in to the application
  So that I can access the application dashboard

  Background:
    Given I navigate to the application login page

  @smoke @regression
  Scenario: Successful login with valid credentials

    When I enter valid username
    And I enter valid password
    And I click on the login button
    Then I should be redirected to the dashboard
    And I should see the dashboard title

  @regression
  Scenario: Verify login page elements

    Then I should see the username field
    And I should see the password field
    And I should see the login button