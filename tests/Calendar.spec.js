const {test,expect} = require('@playwright/test');

test('Calender date selection', async ({page})=>{

    const year = "2028";
    const month = "06";
    const date = "01";

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(year).click();
    const monthName = await page.locator('.react-calendar__tile.react-calendar__year-view__months__month').nth(Number(month)-1).textContent();
    await page.locator('.react-calendar__tile.react-calendar__year-view__months__month').nth(Number(month)-1).click();
   
    const DDMMYYYY = page.locator('abbr[aria-label="'+monthName+' '+(Number(date))+', '+(Number(year))+'"]')
    await DDMMYYYY.click();
    await expect( page.locator('.react-date-picker__inputGroup input[type="date"]')).toHaveValue(year+'-'+month+'-'+date);
    
})