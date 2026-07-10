import { Page, expect } from "@playwright/test";

export class orderConfirmationPage {

    page:Page;
    constructor(page:Page) {
        this.page = page;
    }


    async verifyOrder(productName:string) {
        expect(await this.page.locator('.hero-primary').textContent()).toBe(' Thankyou for the order. ');
        expect(await this.page.locator('div:has-text("' + productName + '")').last().textContent()).toBe(productName);
        const tempOrderId:any = await this.page.locator('label.ng-star-inserted').textContent();
        const orderId = tempOrderId.replaceAll('|', '').trim();
        return orderId;
    }

    async navigateToOrdersPage(){
        await this.page.locator('button[routerlink="/dashboard/myorders"]').click();
        await this.page.locator('tr.ng-star-inserted th').last().waitFor();
    }

}