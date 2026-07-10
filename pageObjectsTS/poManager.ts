import { Page } from '@playwright/test';
import { loginPage } from '../pageObjectsTS/loginPage';
import { homePage } from '../pageObjectsTS/homePage';
import { cartPage } from '../pageObjectsTS/cartPage';
import { checkoutPage } from '../pageObjectsTS/checkoutPage';
import { orderConfirmationPage } from '../pageObjectsTS/orderConfirmationPage';
import { ordersPage } from '../pageObjectsTS/ordersPage'
import { orderSummaryPage } from '../pageObjectsTS/orderSummaryPage';



export class poManager {
    login: loginPage;
    home: homePage;
    cart: cartPage;
    checkout: checkoutPage;
    orderConfirmation: orderConfirmationPage;
    orders: ordersPage;
    orderSummary: orderSummaryPage;

    constructor(page: Page) {
        this.login = new loginPage(page);
        this.home = new homePage(page);
        this.cart = new cartPage(page);
        this.checkout = new checkoutPage(page);
        this.orderConfirmation = new orderConfirmationPage(page);
        this.orders = new ordersPage(page);
        this.orderSummary = new orderSummaryPage(page);

    }
    getLoginPage() {
        return this.login;
    }

    getHomePage() {
        return this.home;
    }

    getCartPage() {
        return this.cart;
    }

    getCheckoutPage() {
        return this.checkout;
    }

    getOrderConfirmationPage() {
        return this.orderConfirmation;
    }

    getOrdersPage() {
        return this.orders;
    }

    getOrderSummarypage() {
        return this.orderSummary;
    }
}
