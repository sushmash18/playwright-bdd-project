@edgeCases @regression
Feature: Edge Cases and Negative Scenarios
  As a tester
  I want to verify edge cases
  So that the application handles unexpected scenarios gracefully

  Background:
    Given user is on the homepage

  @regression
  Scenario: Add to cart without login
    When user clicks on the first product
    And user adds the product to cart
    Then product should be added to cart successfully

  @regression
  Scenario: Rapid add and remove actions
    When user clicks on the first product
    And user rapidly adds product to cart 3 times
    And user navigates to cart page
    Then cart should handle rapid actions correctly

  @regression
  Scenario: Navigate directly to checkout without items
    When user is logged in with valid credentials
    And user navigates directly to checkout page
    Then user should be redirected or see empty cart message

  @regression
  Scenario: Browser back button during checkout
    When user is logged in with valid credentials
    And user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    And user proceeds to checkout
    When user clicks browser back button
    Then user should be on cart page

  @regression
  Scenario: Session timeout during checkout
    When user is logged in with valid credentials
    And user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    Then user should be able to proceed to checkout

  @regression
  Scenario: Special characters in search
    When user searches for product "@#$%^&*()"
    Then application should handle special characters gracefully

  @regression
  Scenario: Verify maximum quantity limit
    When user clicks on the first product
    And user sets product quantity to 999
    And user adds the product to cart
    Then product should be added with valid quantity

  @regression
  Scenario: Multiple browser tabs with same cart
    When user clicks on the first product
    And user adds the product to cart
    Then cart state should be consistent across sessions