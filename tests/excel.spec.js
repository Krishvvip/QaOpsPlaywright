const { test, expect } = require('@playwright/test');
const excelJS = require('exceljs');

async function excelRead() {
    const workbook = new excelJS.Workbook();
    await workbook.xlsx.readFile("D:/download.xlsx");
    const worksheet = workbook.getWorksheet('Sheet1')
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            console.log(cell.value);
            if (cell.value === "Apple") {
                cell.value = "mathiten";
                console.log(cell.value);
            }
        });
    })
    return workbook
}

async function excelWrite(workbook) {
    await workbook.xlsx.writeFile('D:/download.xlsx');
}

test('Excel file download', async ({page}) => {

    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();
    const downloads = await downloadPromise;
    await downloads.saveAs("D:/download.xlsx");
    const workbook = await excelRead();
    await excelWrite(workbook);
    await page.locator('#fileinput').click;
    await page.locator('#fileinput').setInputFiles("D:/download.xlsx");
    await page.pause();

    
})