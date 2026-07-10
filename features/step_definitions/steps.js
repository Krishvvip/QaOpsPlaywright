const { Given, When } = require('@cucumber/cucumber');
const { poManager } = require('../../pageObjects/poManager');

Given('Login with {string} and {string}', async function (userName, UserPassword) {
  await this.login.goTo();
  await this.login.login(userName, UserPassword);
});

When('Add {string} to the cart and navigate to cart page', async function (productName) {
  await this.home.addToCart(productName);
  //await home.addToCart(productName2);
  await this.home.navigateToCart();
});

When('verify the product {string} and place order', async function (productName) {
  await this.cart.verifyProductsInCart(productName);
  await this.cart.navigateToCheckout();
  await this.checkout.creditCardPayment();
  await this.checkout.selectCountry();
  await this.checkout.placeOrder();
});