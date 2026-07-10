class homePage {

    constructor(page) {
        this.page = page;
    }

    async addToCart(productName) {
        await this.page.locator('.card-body b').last().waitFor();
        const allProductlist = await this.page.locator('.card-body b').allTextContents();

        for (let i = 0; i < allProductlist.length; i++) {
            if (allProductlist[i] === productName) {
                await this.page.locator('.card-body button.btn.w-10.rounded').nth(i).click();
                break;
            }
        }
    }


    async navigateToCart() {
        await this.page.locator('button[routerlink="/dashboard/cart"]').click();
    }


}



module.exports = {
    homePage
};