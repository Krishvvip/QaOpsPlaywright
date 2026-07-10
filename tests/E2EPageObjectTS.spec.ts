import { test} from '@playwright/test';
import { poManager } from '../pageObjectsTS/poManager';

import dataSet from '../utils/testData.json'
import { customDataFromFixture } from '../utils/fixtureTestDataTS'


//test.describe.configure({mode:'serial'})
for (const data of dataSet) {


    test(`@Web complete E2E flow ${data.productName}`, async ({ page, browser }) => {

        browser.newContext();

        const POManager = new poManager(page);
        const login = POManager.getLoginPage();
        const home = POManager.getHomePage();
        const cart = POManager.getCartPage();
        const checkout = POManager.getCheckoutPage();
        const orderConfirmation = POManager.getOrderConfirmationPage();
        const orders = POManager.getOrdersPage();
        const orderSummary = POManager.getOrderSummarypage();


        await login.goTo();
        await login.login(data.email, data.password);
        await home.addToCart(data.productName);
        //await home.addToCart(productName2);
        await home.navigateToCart();
        await cart.verifyProductsInCart(data.productName);
        await cart.navigateToCheckout();
        await checkout.creditCardPayment();
        await checkout.verifyUserEmail(data.email);
        await checkout.selectCountry();
        await checkout.placeOrder();
        const orderId = await orderConfirmation.verifyOrder(data.productName);
        await orderConfirmation.navigateToOrdersPage();
        await orders.viewOrderDetails(orderId);
        await orderSummary.verifyOrderId(orderId);
        await orderSummary.verifyEmailId(data.email);
        await orderSummary.verifyProduct(data.productName);
    })

}

customDataFromFixture('Custom fixture data testing', async ({ page, testDataFromCustomFixture }) => {

        const POManager = new poManager(page);
        const login = POManager.getLoginPage();
        const home = POManager.getHomePage();

        await login.goTo();
        await login.login(testDataFromCustomFixture.email, testDataFromCustomFixture.password);
    })