Feature: Checkout functionality

    Background:
        Given user on the E-commerce website home page
        When user click the sign in or Register Button
        And Enter user "agilanmunisamy2003@gmail.com" and "Agilan@123"
        And click login button
        Then user should be on the product page
        When user click the shop link in navbar
        And Add a product to the cart
        And user the cart page after adding a product
        And click the checkout button
        And check it redirect the order summary page

    @checkoutValid
    Scenario: Checkout with valid data

        When user on checkout page
        Then Confirm the email is present in contact information

        When user enter checkout details
        And user click the both check box of Addition order information
        And user verifies order summary
        And click the place order button the check out page