class loginPage {

    constructor(page) {
        this.page = page;
        this.userName = page.locator('#userEmail');
        this.userPassword = page.locator('#userPassword');
        this.signInButton = page.locator('#login');
    }

    async goTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async login(email, password) {
        await this.userName.fill(email);
        await this.userPassword.fill(password);
        await this.signInButton.click();

    }


}

module.exports = { loginPage };