Feature: Register Page (Vaseegrah veda)

    Background:
        Given user on the E-commerce website home page



    @ValidRegister
    Scenario Outline: Validating the register page with valid email

        When click the sign or register
        And click the create a account
        And Enter you "<email>" in textbox
        And click the register button
        Then user on my account page

        Examples:
            | email                 |
            | testuser123@gmail.com |



    @InvalidRegister
    Scenario Outline: Validating register with existing email

        When click the sign or register
        And click the create a account
        And Enter you "<email>" in textbox
        And click the register button
        Then user should see register error message

        Examples:
            | email                        |
            | agilanmunisamy2003@gmail.com |