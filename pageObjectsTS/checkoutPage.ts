import { Page, expect } from "@playwright/test";

export class checkoutPage {

    page:Page;
    expiryMonth:string;
    expiryDate: string;
    constructor(page:Page) {
        this.page = page;
        this.expiryMonth = "03";
        this.expiryDate = "30";
    }

    async creditCardPayment() {
        await this.page.locator('select.input.ddl').first().selectOption(this.expiryMonth);
        await this.page.locator('select.input.ddl').last().selectOption(this.expiryDate);

    }

    async verifyUserEmail(email:string) {
        await expect(this.page.locator('input[class="input txt text-validated ng-untouched ng-pristine ng-valid"]')).toHaveValue(email);
    }

    async selectCountry() {
        await this.page.locator('input[placeholder="Select Country"]').pressSequentially('ind');
        await this.page.locator('button .ng-star-inserted').nth(1).click()
    }
    async placeOrder() {
        await this.page.locator('.btnn.action__submit.ng-star-inserted').click();
    }

}