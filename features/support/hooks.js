const {Before,BeforeAll,BeforeStep, After,AfterAll,AfterStep}=require('@cucumber/cucumber')
const { chromium } = require('@playwright/test');
const { poManager } = require('../../pageObjects/poManager');

BeforeAll(function(){
    console.log("Before All executed");
})

Before({tags:'@order'},async function (){
    const browser = await chromium.launch({headless:false});
  const context = await browser.newContext();
  this.page = await context.newPage();
  this.POManager = new poManager(this.page);
    this.login = this.POManager.getLoginPage();
    this.home = this.POManager.getHomePage();
    this.cart = this.POManager.getCartPage();
    this.checkout = this.POManager.getCheckoutPage();
    console.log("Before executed");
})

BeforeStep(function(){
    console.log("Before step executed");
})

AfterStep(function(){
    console.log("After step executed");
})

After(function(){
    console.log("After executed");
})

AfterAll(function(){
    console.log("After All executed");
})
