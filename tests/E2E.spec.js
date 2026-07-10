const {test,expect} = require('@playwright/test');

test('complete E2E flow', async ({page}) => {
    
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const productName = "ZARA COAT 3";
    const email = "krishtest@gmail.com";
    const expiryMonth = "03";
    const expiryDate = "30";
    const CVV = "666";
    const nameOnCard = "tester";
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Test@123');
    await page.locator('#login').click();
    await page.locator('.card-body b').last().waitFor();
    const allProductlist = await page.locator('.card-body b').allTextContents();

    for(let i=0; i<allProductlist.length; i++){
        if(allProductlist[i] === productName){
            await page.locator('.card-body button.btn.w-10.rounded').nth(i).click();
            break;
        }
    }
    await page.locator('button[routerlink="/dashboard/cart"]').click();
    await expect(page.locator('.cartSection h3')).toHaveText(productName);
    await page.locator('.btn.btn-primary:has-text("Checkout")').click();
    await page.locator('select.input.ddl').first().selectOption(expiryMonth);
    await page.locator('select.input.ddl').last().selectOption(expiryDate);
   
    await expect(page.locator('input[class="input txt text-validated ng-untouched ng-pristine ng-valid"]')).toHaveValue(email);
    await page.locator('input[placeholder="Select Country"]').pressSequentially('ind');
    await page.locator('button .ng-star-inserted').nth(1).click()
    await page.locator('.btnn.action__submit.ng-star-inserted').click();

    expect(await page.locator('.hero-primary').textContent()).toBe(' Thankyou for the order. ');
    expect(await page.locator('div:has-text("'+productName+'")').last().textContent()).toBe(productName);
    const tempOrderId = await page.locator('label.ng-star-inserted').textContent();
    const orderId = tempOrderId.replaceAll('|','').trim();
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    await page.locator('tr.ng-star-inserted th').last().waitFor();
    const orderIdList = await page.locator('tr.ng-star-inserted th').allTextContents();
    console.log(orderId);
    console.log(orderIdList);

    for(let i=0; i<orderIdList.length; i++){
        console.log("outside condition"+ orderIdList[i] +"="+ orderId);
        if(orderIdList[i] === orderId){
            console.log("inside condition"+ orderId[i] +"="+ orderId);
            await page.locator('tr.ng-star-inserted td button:has-text("View")').nth(i).click();
            break;
        }else{
            console.log(orderIdList[i] +"="+ orderId);
        }
    }

    expect(await page.locator('.email-title').textContent()).toBe(' order summary ');
    expect(await page.locator('.col-text.-main').textContent()).toBe(orderId);
    expect((await page.locator('.address p').first().textContent()).trim()).toBe(email);
    expect((await page.locator('.address p').nth(2).textContent()).trim()).toBe(email);
    expect((await page.locator('.title').textContent()).trim()).toBe(productName);

})