Feature: Application smoke checks
  Scenario: Application is reachable
    Given the application is open
    Then the page should have a title
