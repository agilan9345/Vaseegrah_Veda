Feature: Checkout functionality

    Background:
        Given user on the E-commerce website home page
        When user click the sign in or Register Button
        And Enter user "Agilan2472003@gmail.com" and "Agilan@123"
        And click login button
        Then user should be on the product page
        When user click the shop link in navbar
        And Add a product to the cart
        And user the cart page after adding a product
        And click the checkout button
        And check it redirect the order summary page

    @checkoutValid
    Scenario Outline: Checkout with multiple data sets
        When user on checkout page
        Then Confirm the email is present in contact information
        When user enter checkout details "<firstName>" "<lastName>" "<address>" "<city>" "<state>" "<postalCode>" "<phone>"
        And user verifies order summary
        And click the place order button the check out page
        Then user should see "<expectedResult>"

        Examples:
            | firstName | lastName | address     | city        | state | postalCode | phone      | expectedResult                    |
            |           | M        | Krishnagiri | Krishnagiri | TN    | 600001     | 9876543210 | Please enter a valid first name   |
            | Agilan    |          | Krishnagiri | Krishnagiri | TN    | 600001     | 9876543210 | Please enter a valid last name    |
            | Agilan    | M        |             | Krishnagiri | TN    | 600001     | 9876543210 | Please enter a valid address      |
            | Agilan    | M        | Krishnagiri |             | TN    | 600001     | 9876543210 | Please enter a valid city         |
            | Agilan    | M        | Krishnagiri | Krishnagiri | TN    |            | 9876543210 | Please enter a valid state/county |
            | Agilan    | M        | Krishnagiri | Krishnagiri | TN    | 600001     |            | Please enter a valid phone        |
         