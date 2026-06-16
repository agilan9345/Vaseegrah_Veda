Feature: Remove product in cart

 Background:
    Given user on the E-commerce website home page
    When user click the sign in or Register Button
    And Enter user "agilan2472003@gmail.com" and "Agilan@123"
    And click login button
    Then user should be on the product page
@RemoveCart
Scenario: Remove Product in the cart page
When user click the product cart page
And click to remove all product in the product page
Then After remove all product user can able to see the message like no product like that


    
   



