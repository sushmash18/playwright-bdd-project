@product @smoke
Feature: Product Search and Filter
  As a user
  I want to search and filter products
  So that I can find the items I need

  Background:
    Given user is on the homepage

  @smoke @regression
  Scenario: Search for a product by name
    When user searches for product "hammer"
    Then search results should display products related to "hammer"

  @regression
  Scenario: Search with no results
    When user searches for product "xyzabc123notfound"
    Then user should see no products found message

  @smoke @regression
  Scenario: Filter products by category
    When user filters products by category "hand-tools"
    Then products should be filtered by selected category

  @regression
  Scenario: Sort products by price low to high
    When user sorts products by "price-asc"
    Then products should be sorted by price in ascending order

  @regression
  Scenario: Sort products by price high to low
    When user sorts products by "price-desc"
    Then products should be sorted by price in descending order

  @smoke @regression
  Scenario: View product details
    When user clicks on the first product
    Then product details page should be displayed
    And product name, price, and description should be visible