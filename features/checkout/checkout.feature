@checkout @smoke
Feature: Checkout Process
  As a user
  I want to complete the checkout process
  So that I can purchase products

  Background:
    Given user is on the homepage
    And user is logged in with valid credentials

  @smoke @regression
  Scenario: Successful checkout with valid details
    When user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    And user proceeds to checkout
    When user fills in valid billing details
    And user fills in valid payment details
    And user confirms the order
    Then order should be placed successfully

  @regression
  Scenario: Checkout with empty cart
    When user navigates to cart page
    Then proceed to checkout button should be disabled

  @regression
  Scenario: Checkout with invalid shipping details
    When user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    And user proceeds to checkout
    When user fills in invalid billing details
    And user clicks proceed button
    Then user should see validation errors

  @regression
  Scenario: Verify order summary before confirmation
    When user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    And user proceeds to checkout
    When user fills in valid billing details
    And user clicks proceed button
    Then order summary should be displayed with correct total