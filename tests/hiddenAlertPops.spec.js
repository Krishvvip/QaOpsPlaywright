const {test,expect} = require('@playwright/test');
const { promises } = require('node:dns');
const url = "https://rahulshettyacademy.com/AutomationPractice/";

test('Hidden element validation', async ({page})=>{

    await page.goto(url);
    await page.goto("https://www.google.com/");
    await page.goBack();
    await page.goForward();
    await page.goBack();
    await page.locator('#hide-textbox').click();
    const inputField = page.locator('#displayed-text');
    if(inputField.isHidden){
        await page.locator('#show-textbox').click();
        await expect(inputField).toBeVisible();
    }else{
        await expect(inputField).toBeVisible();
    }
}) 

test('Alert popup', async ({page})=>{
    await page.goto(url);
    page.on('dialog', dialog => dialog.accept());
    await page.locator('#alertbtn').click();
    await page.locator('#confirmbtn').click()
    await page.locator('#alertbtn').click();

})

test('Iframe test', async ({page})=>{

    await page.goto(url);
    const framepage = page.frameLocator('#courses-iframe');
    await framepage.locator('.new-navbar-highlighter:visible').nth(0).click();

})

test('switch new tab', async ({page,context})=>{

    await page.goto(url);
    
    const [newtab] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#opentab').click()
    ])
    // await context.waitForEvent('page');
    // const tabs = context.pages();
    // const newtab =tabs[1];
    await newtab.bringToFront();
    await newtab.locator('.ParkwebGetDomain_getDomainCta__FZP8W').click();
})

test.only('switch new window', async ({page,context})=>{

    await page.goto(url);
    
    const [newWindow] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#openwindow').click()
    ])
    await newWindow.bringToFront();
    await newWindow.locator('.ParkwebGetDomain_getDomainCta__FZP8W').click();
})


