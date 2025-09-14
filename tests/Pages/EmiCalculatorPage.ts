import { Page } from '@playwright/test';

export class EmiCalculatorPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.magicbricks.com/?reqFrom=OA');
    await this.page.getByRole('link',{name:'Home Loans'}).click();
    // await this.page.locator('.drop-call',{hasText:'Explore'}).getByRole('link',{name:'Home Loan EMI Calculator'}).click()
    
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
    await newPage.pause();
    
  }

  async enterLoanAmount(amount: string) {
    await this.page.locator('#amountRequiredEmiCal').fill("10000")
  }

  async enterTenure(tenure: string) {
    await this.page.fill('#loanTenure', tenure);
  }

  async enterInterestRate(rate: string) {
    await this.page.fill('#interestRate', rate);
  }

  async clickCalculate() {
    await this.page.click('#btnCalculate');
  }

  async getEmiValue() {
    return await this.page.textContent('#emiAmount');
  }
}
