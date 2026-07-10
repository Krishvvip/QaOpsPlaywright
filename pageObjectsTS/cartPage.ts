import { Page, expect } from "@playwright/test";

export class cartPage {

    page: Page;
    constructor(page:Page) {
        this.page = page;
    }


    async verifyProductsInCart(productName:string) {
        await expect(this.page.locator('.cartSection h3:has-text("' + productName + '")')).toHaveText(productName);
    }

    async navigateToCheckout() {
        await this.page.locator('.btn.btn-primary:has-text("Checkout")').click();
    }

}


module.exports = { cartPage };