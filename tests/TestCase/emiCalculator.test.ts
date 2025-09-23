import { test, expect } from '@playwright/test';
import { EmiCalculatorPage } from '../Pages/EmiCalculatorPage';
import { getExcelData } from '../Utils/excelUtils';
import * as path from 'path';

const filePath = path.join(__dirname, '../Data/testdata.xlsx');
const testData: any[] = getExcelData(filePath, 'Sheet1');
/*
####################################################################
############# EMI Calculator spec file #############################
####################################################################
*/
test.describe('EMI Calculator - Data Driven Tests', () => {
  testData.forEach((row, index) => {
    test(`Test Case ${index + 1}: Loan=${row.LoanAmount}, Tenure=${row.Tenure}, Interest=${row.InterestRate}`, async ({ page }) => {
      const emiPage = new EmiCalculatorPage(page);
      await emiPage.goto();

      await emiPage.enterLoanAmount(row.LoanAmount.toString());
      await emiPage.page.waitForTimeout(500); // Wait for error to render
      await emiPage.page.locator(emiPage.interestRate).click();

      await expect.soft(emiPage.page.locator(emiPage.loanAmtErr)).not.toBeVisible();
        // await page.keyboard.press('Tab') ;

      await emiPage.enterTenure(row.Tenure.toString());
      await emiPage.enterInterestRate(row.InterestRate.toString());
      
      await emiPage.finalizedProperty(row.PropertyFinalized, row.City?.toLowerCase() || "");
      await emiPage.clickCalculate();
      await expect.soft(emiPage.page.locator(emiPage.yesNo)).not.toBeVisible();
      await expect.soft(emiPage.page.locator(emiPage.empCity)).not.toBeVisible();
      const emiValue = await emiPage.getEmiValue();
      console.log(`EMI Value for Loan ${row.LoanAmount}: ${emiValue}`);
      // await emiPage.page.pause();
    });
  });
});



























// import { test, expect } from '@playwright/test';
// import { EmiCalculatorPage } from '../Pages/EmiCalculatorPage';
// import { getExcelData } from '../Utils/excelUtils';
// import * as path from 'path';

// const filePath = path.join(__dirname, '../Data/testdata.xlsx');

// test('EMI Calculator Test', async ({ page }) => {
//   const emiPage = new EmiCalculatorPage(page);

//   // Fetch data from Excel
//   const data: any = getExcelData(filePath, 'Sheet1');
//   await emiPage.goto();
//   for (const row of data) {
    
//     await emiPage.enterLoanAmount(row.LoanAmount.toString());
//     console.log(row.Tenure.toString());
//     console.log(row.InterestRate.toString());
//     await emiPage.enterTenure(row.Tenure.toString());
//     await emiPage.enterInterestRate(row.InterestRate.toString());
//     await emiPage.clickCalculate();

//     const emiValue = await emiPage.getEmiValue();
//     console.log(`Loan: ${row.LoanAmount}, EMI: ${emiValue}`);
    
//   }
// });