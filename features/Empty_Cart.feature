Feature: Add Cart

  Background:
    Given user on the E-commerce website home page
    When user click the sign in or Register Button
    And Enter user "agilan2472003@gmail.com" and "Agilan@123"
    And click login button
    Then user should be on the product page

  @EmptyCart
  Scenario: Empty cart
    When user click on the cart
    Then message should be "No products in the cart."
    And user clicks the close button
