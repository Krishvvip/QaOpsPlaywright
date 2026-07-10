import  { Page, expect, Locator } from "@playwright/test";

export class orderSummaryPage{

    page: Page;
    constructor(page:Page){
        this.page = page;
    }

    async verifyOrderId(orderId:any){
        expect(await this.page.locator('.email-title').textContent()).toBe(' order summary ');
            expect(await this.page.locator('.col-text.-main').textContent()).toBe(orderId);
    }

    async verifyEmailId(email:string){
        expect((await this.page.locator('.address p').first().textContent())!.trim()).toBe(email);
            expect((await this.page.locator('.address p').nth(2).textContent())!.trim()).toBe(email);
    }

    async verifyProduct(productName:string){
        expect ((await this.page.locator('.title').textContent())!.trim()).toBe(productName);
    }
}
