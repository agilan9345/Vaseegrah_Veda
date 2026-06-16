Feature: Empty WishList

  Background:
    Given user on the E-commerce website home page
    When user click the sign in or Register Button
    And Enter user "agilan2472003@gmail.com" and "Agilan@123"
    And click login button
    Then user should be on the product page

  @EmptyWishList
  Scenario: Empty WishList
    When user click on the Empty WishList
    Then user should able see the message
    Then goback to home page
    
