const {test,expect} = require('@playwright/test');

test('complete E2E flow', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const productName = "ZARA COAT 3";
    const email = "anshika@gmail.com";
    const expiryMonth = "03";
    const expiryDate = "30";
    const CVV = "666";
    const nameOnCard = "tester";
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Iamking@000');
    await page.getByRole('button',{name: "Login"}).click();
    await page.locator('.card-body b').last().waitFor();
    const allProductlist = await page.locator('.card-body b').allTextContents();

    await page.locator('.card-body').filter({hasText:productName}).getByRole('button', {name:"Add to Cart"}).click();
    await page.getByRole('listitem').getByRole('button', { name : "Cart"}).click();
    
    await expect(page.getByText(productName)).toBeVisible();
    await page.getByRole('button', { name : "Checkout"}).click();
    await page.locator('select.input.ddl').first().selectOption(expiryMonth);
    await page.locator('select.input.ddl').last().selectOption(expiryDate);
    
    await expect(page.getByRole('textbox').nth(4)).toHaveValue(email);
    await page.getByPlaceholder('Select Country').pressSequentially('ind');
    await page.getByRole('button', { name : 'India'}).nth(1).click()
    await page.getByText('PLACE ORDER').click();

    expect(await page.getByText('Thankyou for the order.').textContent()).toBe(' Thankyou for the order. ');
    expect(await page.getByText(productName).textContent()).toBe(productName);
    const tempOrderId = await page.locator('label.ng-star-inserted').textContent();
    const orderId = tempOrderId.replaceAll('|','').trim();
    await page.getByRole('button', {name:"Orders"}).click();
    await page.locator('tr.ng-star-inserted th').last().waitFor();
   

    await page.locator('tr.ng-star-inserted').filter({hasText: orderId}).getByRole('button', {name:"View"}).click();
    await page.pause();
    expect(await page.locator('.email-title').textContent()).toBe(' order summary ');
    expect(await page.locator('.col-text.-main').textContent()).toBe(orderId);
    expect((await page.locator('.address p').first().textContent()).trim()).toBe(email);
    expect((await page.locator('.address p').nth(2).textContent()).trim()).toBe(email);
    expect((await page.locator('.title').textContent()).trim()).toBe(productName);

})