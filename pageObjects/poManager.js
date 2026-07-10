const { loginPage } = require('../pageObjects/loginPage');
const { homePage } = require('../pageObjects/homePage');
const { cartPage } = require('../pageObjects/cartPage');
const { checkoutPage } = require('../pageObjects/checkoutPage');
const { orderConfirmationPage } = require('../pageObjects/orderConfirmationPage');
const { ordersPage } = require('../pageObjects/ordersPage');
const { orderSummaryPage } = require('../pageObjects/orderSummaryPage');

class poManager {

    constructor(page) {
        this.login = new loginPage(page);
        this.home = new homePage(page);
        this.cart = new cartPage(page);
        this.checkout = new checkoutPage(page);
        this.orderConfirmation = new orderConfirmationPage(page);
        this.orders = new ordersPage(page);
        this.orderSummary = new orderSummaryPage(page);

    }
    getLoginPage(){
        return this.login;
    }

    getHomePage(){
        return this.home;
    }

    getCartPage(){
        return this.cart;
    }

    getCheckoutPage(){
        return this.checkout;
    }

    getOrderConfirmationPage(){
        return this.orderConfirmation;
    }

    getOrdersPage(){
        return this.orders;
    }

    getOrderSummarypage(){
        return this.orderSummary;
    }
}

module.exports = {poManager};