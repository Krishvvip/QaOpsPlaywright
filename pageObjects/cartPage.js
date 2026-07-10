const { expect } = require('@playwright/test');

class cartPage {

    constructor(page) {
        this.page = page;
    }


    async verifyProductsInCart(productName) {
        await expect(this.page.locator('.cartSection h3:has-text("' + productName + '")')).toHaveText(productName);
    }

    async navigateToCheckout() {
        await this.page.locator('.btn.btn-primary:has-text("Checkout")').click();
    }

}


module.exports = { cartPage };