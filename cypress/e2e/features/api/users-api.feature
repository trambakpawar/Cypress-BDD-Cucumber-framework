Feature: Users API
  As an API consumer
  I want to retrieve users
  So that I can use user records

  Scenario: Retrieve the users collection
    When I request the users collection
    Then the API response status should be 200
    And the response should contain a users collection
