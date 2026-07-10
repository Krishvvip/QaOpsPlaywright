const { test, expect, request } = require('@playwright/test');
const path = require('node:path');
const productName = "ZARA COAT 3";
const email = "anshika@gmail.com";
const expiryMonth = "03";
const expiryDate = "30";
const CVV = "666";
const nameOnCard = "tester";
const loginPayload = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let token;
let orderId;
let productId;

test.beforeAll('API Login', async () => {

    const apiContext = await request.newContext();
    const apiResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: loginPayload
            }
        )
        const jsonApiResponse = await apiResponse.json();
        token = jsonApiResponse.token;


    const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
            data: orderPayload,
            headers: {
                'authorization': token,
                'content-type': 'application/json'
            }
        })
        const jsonOrderResponse = await orderResponse.json();
        console.log(jsonOrderResponse);
        orderId = jsonOrderResponse.orders[0];
        productId = jsonOrderResponse.productOrderId[0];

})

test('API testing', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
   
    await page.getByRole('button', { name: "Orders" }).click();
    await page.locator('tr.ng-star-inserted th').last().waitFor();

    await page.locator('tr.ng-star-inserted').filter({ hasText: orderId }).getByRole('button', { name: "View" }).click();
    expect(await page.locator('.email-title').textContent()).toBe(' order summary ');
    expect(await page.locator('.col-text.-main').textContent()).toBe(orderId);
    expect((await page.locator('.address p').first().textContent()).trim()).toBe(email);
    expect((await page.locator('.address p').nth(2).textContent()).trim()).toBe(email);
    expect((await page.locator('.title').textContent()).trim()).toBe(productName);

})

