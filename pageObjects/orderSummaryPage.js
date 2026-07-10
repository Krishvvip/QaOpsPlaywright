const {expect} = require('@playwright/test');

class orderSummaryPage{

    constructor(page){
        this.page = page;
    }

    async verifyOrderId(orderId){
        expect(await this.page.locator('.email-title').textContent()).toBe(' order summary ');
            expect(await this.page.locator('.col-text.-main').textContent()).toBe(orderId);
    }

    async verifyEmailId(email){
        expect((await this.page.locator('.address p').first().textContent()).trim()).toBe(email);
            expect((await this.page.locator('.address p').nth(2).textContent()).trim()).toBe(email);
    }

    async verifyProduct(productName){
        expect((await this.page.locator('.title').textContent()).trim()).toBe(productName);
    }
}

module.exports = {orderSummaryPage};