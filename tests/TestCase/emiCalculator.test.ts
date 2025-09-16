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
import { test, expect } from '@playwright/test';
import { EmiCalculatorPage } from '../Pages/EmiCalculatorPage';
import { getExcelData } from '../Utils/excelUtils';
import * as path from 'path';

const filePath = path.join(__dirname, '../Data/testdata.xlsx');
const testData: any[] = getExcelData(filePath, 'Sheet1');

test.describe('EMI Calculator - Data Driven Tests', () => {
  testData.forEach((row, index) => {
    test(`Test Case ${index + 1}: Loan=${row.LoanAmount}, Tenure=${row.Tenure}, Interest=${row.InterestRate}`, async ({ page }) => {
      const emiPage = new EmiCalculatorPage(page);
      await emiPage.goto();

      await emiPage.enterLoanAmount(row.LoanAmount.toString());
      await emiPage.page.waitForTimeout(500); // Wait for error to render
      await emiPage.page.locator('body').click()
      // Negative test case: check if error is shown for invalid loan amount
      if (Number(row.LoanAmount) < 100000 || Number(row.LoanAmount) > 1000000000) {
      await expect.soft(emiPage.page.locator(emiPage.loanAmtErr)).toBeVisible();
      console.log(`❌ Invalid Loan Amount: ${row.LoanAmount} - Error message displayed.`);
      
      }
      await emiPage.enterTenure(row.Tenure.toString());
      await emiPage.enterInterestRate(row.InterestRate.toString());
      if (row.PropertyFinalized) {
        await emiPage.finalizedProperty(row.PropertyFinalized.toLowerCase(), row.City?.toLowerCase() || "");
      }
      // await emiPage.page.pause();

      await emiPage.clickCalculate();
      const emiValue = await emiPage.getEmiValue();
      console.log(`EMI Value for Loan ${row.LoanAmount}: ${emiValue}`);
    });
  });
});

