import {Page, Locator} from '@playwright/test';
export class loginPage {

    page : Page;
    userName: Locator;
    userPassword: Locator;
    signInButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.userName = page.locator('#userEmail');
        this.userPassword = page.locator('#userPassword');
        this.signInButton = page.locator('#login');
    }

    async goTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async login(email:string, password:string) {
        await this.userName.fill(email);
        await this.userPassword.fill(password);
        await this.signInButton.click();

    }


}
