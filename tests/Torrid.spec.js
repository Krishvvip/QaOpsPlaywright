const {test, expect} = require('@playwright/test');

test('Torrid cash order placement for insider', async ({page}) => {
    await page.goto('https://dev.web.torrid.com/');
    const changeCountryModal = page.locator("[onclick*='return GlobalE']");
    await changeCountryModal.click();
    const allCountriesDropdown = page.locator("select#gle_selectedCountry");
    await allCountriesDropdown.selectOption("United States");
    const countrySaveAndContinueButton = page.locator("[value='Save & Continue']");
    await countrySaveAndContinueButton.click();
    const emailsignupModalText = page.getByText('EXTRA 20% OFF YOUR FIRST ORDER');
    const signupModalCloseIcon = page.locator('[class="ui-button ui-corner-all ui-widget ui-button-icon-only ui-dialog-titlebar-close"]');
    const modalDisplayed = await emailsignupModalText.waitFor({state: 'visible', timeout: 5000}).then(()=> true).catch(() => false);
    console.log(modalDisplayed);

    if (modalDisplayed) {
        await signupModalCloseIcon.click();
        console.log("modal closed");
    }
    await page.locator('a:has-text("Sign In")').first().click();
    //  const profileIcon = page.locator('[class="user-login"]').first();
    //  await profileIcon.click();

    await page.waitForLoadState('domcontentloaded');
    const emailField = page.locator('input[type="email"]').first();
    const passwordField = page.locator('input#dwfrm_login_password');
    const signInButton = page.locator('button[type="submit"]').first();

    await emailField.fill('devwebinsider@gmail.com');
    await passwordField.fill('Aspire@123');
    await signInButton.click();
    await page.goto('https://dev.web.torrid.com/10208895.html');
    //const sizeDropdown = page.locator('select#dwfrm_product_addtocart_d0_size');
    const sizeDropdown = page.locator('div[class="selected-option selected"]').first();
    sizeDropdown.click();
    const sizeOption = page.locator('div[class="selection-list"]').nth(1);
    await sizeOption.selectOption('2');
    const addToBagButton = page.locator('button#add-to-cart');

})

    
