Feature: Search Bar Validation - Vaseegrah Veda

@searchbar
Scenario Outline: Validate search with different inputs

    Given user is on vaseegrah veda home page
    When user enters "<SearchText>" in the search bar
    And user clicks the search button
    Then "<ExpectedResult>" should be displayed

Examples:
| SearchText       | ExpectedResult                                 |
| Hair oil         | 18 results                                     |
| HAIR OIL         | 18 results                                     |
| 7868242626629364 | No products were found matching your selection |
| @%%&^&^*$%%$^    | No products were found matching your selection |
| hqgedgi2gd2gdg   | No products were found matching your selection |
| randomtest123    | No products were found matching your selection |