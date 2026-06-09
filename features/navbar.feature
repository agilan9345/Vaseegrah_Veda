Feature: Navbar (Vaseegrah Veda)

    Background:
        Given user on the E-commerce website home page
        When user click the sign in or Register Button
        And Enter user "agilan2472003@gmail.com" and "Agilan@123"
        And click login button

    @navbar
    Scenario: Validate navbar functionality

        Given user is on the home page
        When user hovers over the All Categories menu should displayed all listed products
        And user clicks the Shop page link should be redirected to the Shop page
        And user clicks the Contact page link should be redirected to the Contact page
        And user clicks the About page link should be redirected to the About page
        And user clicks the My Account page link should be redirected to the My Account page
        Then again user on the home page
