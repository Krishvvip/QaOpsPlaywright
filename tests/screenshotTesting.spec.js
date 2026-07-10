const { test, expect } = require('@playwright/test');
const { request } = require('node:http');
const { json } = require('node:stream/consumers');
const email = "krishtest@gmail.com";


test('Partial and Full screenshot testing', async ({ page }) => {
    
   
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill(email);
    //Partial Screenshot for only email field using locator
    await page.locator('#userEmail').screenshot({path:'partialScreenshot.png'});
    await page.locator('#userPassword').fill('Test@123');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    //Full Page screenshot
    await page.screenshot({path:'fullPageScreenshot.png'});
    await page.locator('button[routerlink="/dashboard/myorders"]').click();


    page.goto('https://www.microsoft.com/en-us/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook?deeplink=%2Fmail%2F&sdf=0');
    await page.locator('.ocv-feedback-btn.ocv-feedback-btn--left').waitFor();
    //Use the below line to take expected screenshot at 1st run, then command it in 2nd run
    //await page.screenshot({path:'google.png'}); 

    expect(await page.screenshot()).toMatchSnapshot('google.png');
})