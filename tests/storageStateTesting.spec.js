const {test,expect} = require('@playwright/test');
const email = "anshika@gmail.com";
let webContext;
let page;

test.beforeAll('Storage state testing ', async ({browser})=>{
    const context = await browser.newContext();
    const tempPage = await context.newPage();
    await tempPage.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await tempPage.locator('#userEmail').fill(email);
    await tempPage.locator('#userPassword').fill('Iamking@000');
    await tempPage.locator('#login').click();
    await tempPage.waitForLoadState('networkidle');
    await context.storageState({path: 'sample.json'});
    webContext = await browser.newContext({storageState:'sample.json'});
    page = await webContext.newPage();
})

test('test 1', async ()=>{
    //const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

})

test('test 2', async ()=>{
    //const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

})

test('test 3', async ()=>{
    //const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

})