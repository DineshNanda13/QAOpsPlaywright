Feature: Ecommerce validations

  @Regression
  Scenario Outline: Scenario Outline name: Placing the order
    Given User logs into Ecommerce application with "<username>" and "<password>"

    When User adds "<product>" product to cart and navigate to cart page
    Then Verify "<product>" product is displayed in user cart and navigate to checkout page

    When User "<username>" enter details and place the order and navigate to confirmation page
    Then Verify Thankyou message & OrderID is displayed on Confirmation page and navigate to order history page

    When On order history page, confirm OrderID is Present and same as confirmation Page and navigate to Order details page
    Then Verify same orderID is present on that page

    Examples:
      | username           | password  | product         |
      | Paul@gmail.com     | Tube1234$ | ZARA COAT 3     |
      | JennyFox@gmail.com | Fibe1234$ | ADIDAS ORIGINAL |
      | AdamCole@gmail.com | Ssqa1234$ | iphone 13 pro   |
