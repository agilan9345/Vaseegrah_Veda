Feature: AddCart Check out with empty

    Background:
        Given user on the E-commerce website home page
        When user click the sign in or Register Button
        And Enter user "agilan2472003@gmail.com" and "Agilan@123"
        And click login button
        Then user should be on the product page
        When user click the shop link in navbar
        And Add a product to the cart

    @Add_To_cart_With_Empty_Details
    Scenario: Add product to the cart check out empty user details
        When user the cart page after adding a product
        And click the checkout button
        And check it redirect the order summary page
        And click proceed button
        Then User can see error message



