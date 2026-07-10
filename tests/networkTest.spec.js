const { test, expect } = require('@playwright/test');
const { request } = require('node:http');
const email = "krishtest@gmail.com";
const fakePayload ={data:[],"message":"No Orders"};
const fakeorderpayload = {
    data: [
        {
            "_id": "6a4163e1378febeacdd62f51",
            "orderById": "6a415d15378febeacdd622ff",
            "orderBy": "krishtest@gmail.com",
            "productOrderedId": "Sun Jun 28",
            "productName": "ZARA COAT 3",
            "country": "India",
            "productDescription": "Apple phone",
            "productImage": "https://rahulshettyacademy.com/api/ecom/uploads/productImage_1767959232316.jpeg",
            "orderDate": null,
            "orderPrice": "11500",
            "__v": 0
        }
    ],
    count: 1,
    message: "Orders fetched for customer Successfully"
};

test('test 1', async ({ page }) => {
    
    await page.route('**/*.{jpg,webp}', route => {
        route.abort();
    })
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Test@123');
    await page.pause();
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    
    
    //method 1
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6a415d15378febeacdd622ff', async route => {

        let body = JSON.stringify(fakeorderpayload);
        const response = await page.request.fetch(route.request());
        await route.fulfill({response, body,});
    });

    //Method 2
    // await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', async route => {

    //     route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/620c7bf148767f1f1215d2ca'})
    // });


    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    
})