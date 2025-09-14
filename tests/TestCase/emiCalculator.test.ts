import { test, expect } from '@playwright/test';
import { EmiCalculatorPage } from '../Pages/EmiCalculatorPage';
import { getExcelData } from '../Utils/excelUtils';
import * as path from 'path';

const filePath = path.join(__dirname, '../Data/testdata.xlsx');

test('EMI Calculator Test', async ({ page }) => {
  const emiPage = new EmiCalculatorPage(page);

  // Fetch data from Excel
  const data: any = getExcelData(filePath, 'Sheet1');

  for (const row of data) {
    await emiPage.goto();
    await emiPage.enterLoanAmount("1000");
    await emiPage.enterTenure(row.Tenure.toString());
    await emiPage.enterInterestRate(row.InterestRate.toString());
    await emiPage.clickCalculate();

    const emiValue = await emiPage.getEmiValue();
    console.log(`Loan: ${row.LoanAmount}, EMI: ${emiValue}`);
    expect(emiValue).not.toBeNull();
  }
});
