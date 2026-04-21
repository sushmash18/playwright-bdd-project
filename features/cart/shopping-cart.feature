@cart @smoke
Feature: Shopping Cart Management
  As a user
  I want to manage my shopping cart
  So that I can add, update, and remove products

  Background:
    Given user is on the homepage

  @smoke @regression
  Scenario: Add single product to cart
    When user clicks on the first product
    And user adds the product to cart
    Then product should be added to cart successfully

  @regression
  Scenario: Add multiple products to cart
    When user clicks on the first product
    And user adds the product to cart
    And user navigates back to homepage
    When user clicks on the second product
    And user adds the product to cart
    Then cart should contain 2 products

  @regression
  Scenario: Remove product from cart
    When user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    When user removes the first product from cart
    Then cart should be empty

  @regression
  Scenario: Update product quantity in cart
    When user clicks on the first product
    And user adds the product to cart
    And user navigates to cart page
    When user updates quantity to 3 for first product
    Then product quantity should be updated to 3

  @smoke @regression
  Scenario: Add product with custom quantity
    When user clicks on the first product
    And user sets product quantity to 5
    And user adds the product to cart
    And user navigates to cart page
    Then first product should have quantity 5

  @regression
  Scenario: Verify cart icon shows correct item count
    When user clicks on the first product
    And user adds the product to cart
    Then cart icon should show item count as 1