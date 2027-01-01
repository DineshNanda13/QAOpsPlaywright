const ExcelJS = require("exceljs");
const {test, expect} = require("@playwright/test");
//Update Mango price to 350
const writeExcel = async (searchText, replaceText, change,filePath, sheetNumber) =>  // ()=>  ->  function functionName
{
    
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const workSheet = workbook.getWorksheet(sheetNumber);

    const output = await readExcel(workSheet, searchText);
    
    const cell = workSheet.getCell(output.row, output.column + change.col);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
    
};

const readExcel = async (workSheet, searchText)=> {
    let output = {row: -1, column: -1};
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if(cell.value == searchText){
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });
    return output;
}
//excel test changes in dinesh_fixes branch
test('Upload Download Excel Validation', async ({page})=>{
    const textSearch = 'Mango';
    const updateValue = '350';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole("button",{name:'Download'}).click();
    const download = await downloadPromise;
    await download.saveAs("C:/Users/danny/Downloads/download.xlsx");

    await writeExcel(textSearch, updateValue, {row:0, col:2},
        "C:/Users/danny/Downloads/download.xlsx", "Sheet1");

    await page.locator("#fileinput").click();
    await page.locator
    ("#fileinput").setInputFiles("C:/Users/danny/Downloads/download.xlsx");

    const textLocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole("row").filter({has: textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
});