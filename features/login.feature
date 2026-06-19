Feature: Login E-commerce website (Vaseegrah veda)

    @valid_Login
    Scenario Outline: Valid login functionality
        Given user on the E-commerce website home page
        When user click the sign in or Register Button
        And Enter user "<email>" and "<password>"
        And click login button
        Then Check your on the product page

        Examples:
            | email                    | password   |
            | agilanmunisamy2003@gmail.com | Agilan@123 |


    @Invalid_Login
    Scenario Outline: Invalid login functionality
        Given user on the E-commerce website home page
        When user click the sign in or Register Button
        And Enter user "<email>" and "<password>"
        And click login button
        Then check "<errormessage>"

        Examples:
            | email                   | password   | errormessage                                    |
            |                         |            | Wrong username or password. Please try again!!! |
            | agilan2472003@gmail.com | Agilan@12  | Wrong username or password. Please try again!!! |
            | agilan62436@gmail.com   | Agilan@123 | Wrong username or password. Please try again!!! |
