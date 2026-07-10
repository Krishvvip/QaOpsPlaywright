import { Page } from "@playwright/test";
export class ordersPage {

    page: Page;
    constructor(page:Page) {
        this.page = page;
    }

    async viewOrderDetails(orderId:any) {
        const orderIdList = await this.page.locator('tr.ng-star-inserted th').allTextContents();
        console.log(orderId);
        console.log(orderIdList);

        for (let i = 0; i < orderIdList.length; i++) {
            console.log("outside condition" + orderIdList[i] + "=" + orderId);
            if (orderIdList[i] === orderId) {
                console.log("inside condition" + orderId[i] + "=" + orderId);
                await this.page.locator('tr.ng-star-inserted td button:has-text("View")').nth(i).click();
                break;
            } else {
                console.log(orderIdList[i] + "=" + orderId);
            }
        }
    }
}
