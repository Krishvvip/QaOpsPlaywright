Feature: E2E

@order
Scenario Outline: cucumber order placement
    Given Login with "<userName>" and "<password>"
    When Add "ADIDAS ORIGINAL" to the cart and navigate to cart page
    When verify the product "ADIDAS ORIGINAL" and place order

    Examples:
        | userName              | password | 
        | krishtest@gmail.com   | Test@123 |
        | dfghjk@gmail.com   | Test@123 | 
    
@order
Scenario: cucumber order placement
    Given Login with "krishtest@gmail.com" and "Test@123"
    When Add "ADIDAS ORIGINAL" to the cart and navigate to cart page