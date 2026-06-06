Feature: Logout functionality (Vaseegrah veda)

  Background:
    Given user on the E-commerce website home page
    When user click the sign in or Register Button
    And Enter user "agilan2472003@gmail.com" and "Agilan@123"
    And click login button

  @logout
  Scenario: Validating logout functionality
    When user clicks on account section
    And user clicks on logout button
    Then user should be logged out successfully
    