@auth @smoke
Feature: User Authentication
  As a user
  I want to be able to login and logout
  So that I can access my account

  Background:
    Given user is on the homepage

  @smoke @regression
  Scenario: Successful login with valid credentials
    When user navigates to login page
    And user enters valid credentials
    And user clicks login button
    Then user should be logged in successfully

  @regression
  Scenario: Login with invalid credentials
    When user navigates to login page
    And user enters invalid credentials
    And user clicks login button
    Then user should see an error message

  @regression
  Scenario: Login with invalid email format
    When user navigates to login page
    And user enters email "notanemail" and password "welcome01"
    And user clicks login button
    Then user should see an error message

  @regression
  Scenario: Login with empty password
    When user navigates to login page
    And user enters email "customer@practicesoftwaretesting.com" and password ""
    And user clicks login button
    Then user should see an error message

  @smoke @regression
  Scenario: Successful logout
    When user navigates to login page
    And user enters valid credentials
    And user clicks login button
    And user should be logged in successfully
    When user clicks logout
    Then user should be logged out successfully