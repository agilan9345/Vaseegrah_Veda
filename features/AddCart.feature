Feature: Add Product to cart 

 Background:
    Given user on the E-commerce website home page
    When user click the sign in or Register Button
    And Enter user "agilan2472003@gmail.com" and "Agilan@123"
    And click login button
    Then user should be on the product page
    
@AddProduct
Scenario: Add Product to cart
When user click the shop link in navbar
And Add a product to the cart
 





  