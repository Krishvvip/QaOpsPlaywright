const {test, expect} = require('@playwright/test');

test('first test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
  await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy')
  const usernamefield = page.locator('input#username');
  const passwordfield = page.locator('input#password');
  const signInButton = page.locator('input#signInBtn');
  const checkbox = page.locator('input#terms');
  const PhoneModal = "Samsung Note 8";
    await usernamefield.fill('hari');
    await passwordfield.fill('123');
    await checkbox.click();
    await checkbox.uncheck();
    await checkbox.check();
    await checkbox.setChecked(true);
    await signInButton.click();

    const errorMessage = page.locator('[style*="block"]');
    await errorMessage.waitFor();
    if (await errorMessage.isVisible()) {
        await usernamefield.fill('rahulshettyacademy');
        await passwordfield.fill('Learning@830$3mK2');
        await signInButton.click();
  
    }
    await page.locator('app-card').last().waitFor();
    const phoneList = await page.locator('app-card h4 a').allTextContents();
  

    for(let i = 0; i<phoneList.length; i++){
      if(phoneList[i] === PhoneModal){
        await page.locator('app-card button').nth(i).click();
        break;
      }
    }

    await page.locator('a:has-text("Checkout")').click();
    await expect(page.locator('tbody tr a:has-text("'+PhoneModal+'")')).toBeVisible();
    await page.locator('button[class="btn btn-success"]').click();
    await page.locator('#country').pressSequentially('ind');
    await page.locator('ul li:has-text("India")').click();
    await page.getByText('I agree with the term &').click();
    //await page.locator('label:has-text("I agree with the ")').click;
    //await page.getByRole('button', { name: 'Purchase' })
    await page.locator('input.btn.btn-success.btn-lg').click();
    await expect(page.locator('div div div:has-text(" Thank you! Your order will be delivered in next few weeks")')).toBeVisible();
    await page.pause();
    await console.log('test completed successfully');
})
    