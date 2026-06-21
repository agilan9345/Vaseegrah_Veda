# Feature: Invalid Data checking

#     Background:
#         Given user on the E-commerce website home page
#         When user click the sign in or Register Button
#         And Enter user "agilan2472003@gmail.com" and "Agilan@123"
#         And click login button
#         Then user should be on the product page
#         When user click the shop link in navbar
#         And Add a product to the cart

#     @invalidData
#     Scenario Outline: Validation with invalid checkout data
#         When user on the vv checkout page
#         Then check email text the email is present in contact information
#         When "<firstName>""<lastName>" "<address>" "<city>" "<postalCode>" "<phone>"
#         And click the place order button
#         Then validation message "<errorMessage>" should be displayed

#         Examples:
#             | firstName | lastName | address | city | postalCode | phone      | errorMessage                     |
#             |           | Munisamy | Address | City | 635203     | 9345973279 | Please enter a valid first name  |
#             | Agilan    |          | Address | City | 635203     | 9345973279 | Please enter a valid last name   |
#             | Agilan    | Munisamy |         | City | 635203     | 9345973279 | Please enter a valid address     |
#             | Agilan    | Munisamy | Address |      | 635203     | 9345973279 | Please enter a valid city        |
#             | Agilan    | Munisamy | Address | City |            | 9345973279 | Please enter a valid postal code |
#             | Agilan    | Munisamy | Address | City | 635203     |            | Please enter a valid phone       |
