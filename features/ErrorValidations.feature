Feature: Error validations

  @NegativeScenario
  Scenario Outline: Scenario Outline name: Adding incorrect credentials
    Given User tries to log into Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

  Examples:
      | username       | password | 
      | DineshNanda    | learning |
      | h12@gmail.com  | learn123 |