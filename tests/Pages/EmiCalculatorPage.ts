import { Page } from '@playwright/test';

export class EmiCalculatorPage {
  readonly page: Page;
  readonly loanAmtErr: string;

  constructor(page: Page) {
    this.page = page;

    this.loanAmtErr = '[id="amountRequiredEmiCalError"]';
  }

  
  async goto() {
    await this.page.goto('https://www.magicbricks.com/?reqFrom=OA');
    await this.page.getByRole('link',{name:'Home Loans'}).click();
    await this.page.locator('.drop-call',{hasText:'Explore'}).getByRole('link',{name:'Home Loan EMI Calculator'}).hover()
    await this.page.waitForTimeout(1500); // Wait for error to render

    // Wait for the new page (tab) when clicking EMI Calculator
    const [newPage] = await Promise.all([
    this.page.context().waitForEvent('page'), // wait for a new page to open
    this.page.locator('.drop-call', { hasText: 'Explore' })
             .getByRole('link', { name: 'Home Loan EMI Calculator' })
             .click()
  ]);

  // Bring focus to the new page
  await newPage.bringToFront();
    this.page = newPage;
  await this.page.waitForSelector('#amountRequiredEmiCal');
    // await newPage.pause();
    
  }


  async enterLoanAmount(amount: string) {
    await this.page.locator('#amountRequiredEmiCal').fill(amount);
  }

async enterTenure(tenure: string) {
  // Click the input field to show the dropdown
  await this.page.locator('#loanTenureEmiCal').fill(tenure);

  // Wait for the dropdown to be visible
  // await this.page.waitForSelector('#loan-tenure_Emi', { state: 'visible' });

  // Click the desired option
  // await this.page.locator('#loan-tenure_Emi li').filter({ hasText: tenure }).click();
}


  async enterInterestRate(rate: string) {
    await this.page.fill('#interestRateEmiCal', rate);
  }
async finalizedProperty(yesNo: string, city: string = "") {
  if (yesNo === "yes") {
    await this.page.locator('[for="emiPropFinalizedYes"]').click();
    if (city) {
      await this.page.locator('.hl__dropdown__container').click();
      await this.page.waitForSelector('.hl__dropdown__lst.scrollbar', { state: 'visible' });
      await this.page.locator('.hl__dropdown__itm').filter({ hasText: city }).first().click();
    }
  } else if (yesNo === "no") {
    await this.page.locator('[for="emiPropFinalizedNo"]').click();
  }
}




  async clickCalculate() {
    await this.page.getByRole('link',{name:"Recalculate Your EMI"}).click()
  }

  async getEmiValue() {
    return await this.page.textContent('#InterestAmount');
  }
}
