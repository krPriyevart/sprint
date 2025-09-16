import { Page } from '@playwright/test';

export class EmiCalculatorPage {
  readonly page: Page;
  // homeLone: any;
  dropEmiCal :any;
  dropEmiText:any;
  amtInput : any;
  homeLone: string;
  explore: string;
  emiTenure : string;
  interestRate : any;
  dropContener : any;
  dropSelector : any;
  dropItem : any;
  reCalEmi : any;
  inteAmt : any;
  link : any;
  readonly emiNo : any;
  readonly emiYes : any;
  readonly loanAmtErr: string;
  readonly yesNo: string;
  readonly empCity: string;

  constructor(page: Page) {
    this.page = page;
    this.dropEmiCal = '.drop-call';
    this.dropEmiText = 'Home Loan EMI Calculator';
    this.homeLone = 'Home Loans';
    this.explore = 'Explore';
    this.link = 'link';
    this.emiTenure = '#loanTenureEmiCal';
    this.emiYes = '[for="emiPropFinalizedYes"]';
    this.dropContener = '.hl__dropdown__container';
    this.dropSelector = '.hl__dropdown__lst.scrollbar';
    this.dropItem = '.hl__dropdown__itm';
    this.emiNo = '[for="emiPropFinalizedNo"]';
    this.reCalEmi = "Recalculate Your EMI";
    this.inteAmt = '#InterestAmount';
    this.amtInput   = '#amountRequiredEmiCal';
    this.interestRate = '#interestRateEmiCal';
    this.loanAmtErr = '[id="amountRequiredEmiCalError"]';
    this.yesNo = 'form [id="emiPropFinalizedError"]';
    this.empCity = '[id="hlSelectedCityError"]'
  }

  
  async goto() {
    await this.page.goto('https://www.magicbricks.com/?reqFrom=OA');
    await this.page.waitForTimeout(3000); // Wait for error to render

    await this.page.getByRole('link',{name:this.homeLone}).click();
    await this.page.waitForTimeout(1500); // Wait for error to render

    await this.page.locator(this.dropEmiCal,{hasText:this.explore}).getByRole('link',{name:this.dropEmiText}).hover()
    await this.page.waitForTimeout(1500); // Wait for error to render

    // Wait for the new page (tab) when clicking EMI Calculator
    const [newPage] = await Promise.all([
    this.page.context().waitForEvent('page'), // wait for a new page to open
    this.page.locator(this.dropEmiCal,{hasText:this.explore}).getByRole('link',{name:this.dropEmiText}).click()
  ]);

  // Bring focus to the new page
  await newPage.bringToFront();
    this.page = newPage;
  await this.page.waitForSelector(this.amtInput);
    // await newPage.pause();
    
  }


  async enterLoanAmount(amount: string) {
    await this.page.waitForTimeout(500); // Wait for error to render

    await this.page.locator(this.amtInput).fill(amount);
  }

async enterTenure(tenure: string) {
  // Click the input field to show the dropdown
  await this.page.locator(this.emiTenure).fill(tenure);

  // Wait for the dropdown to be visible
  // await this.page.waitForSelector('#loan-tenure_Emi', { state: 'visible' });

  // Click the desired option
  // await this.page.locator('#loan-tenure_Emi li').filter({ hasText: tenure }).click();
}


  async enterInterestRate(rate: string) {
    await this.page.fill(this.interestRate, rate);
  }
async finalizedProperty(yesNo: string, city: string = "") {
  if (yesNo === "yes") {
    await this.page.locator(this.emiYes).click();
    if (city) {
      await this.page.locator(this.dropContener).click();
      await this.page.waitForSelector(this.dropSelector, { state: 'visible' });;
      await this.page.locator(this.dropItem).filter({ hasText: city }).first().click();
    }
  } else if (yesNo === "no") {
    await this.page.locator(this.emiNo).click();
  }
}




  async clickCalculate() {
    await this.page.waitForTimeout(500); // Wait for error to render

    await this.page.getByRole(this.link,{name:this.reCalEmi}).click()
  }

  async getEmiValue() {
    await this.page.waitForTimeout(500); // Wait for error to render

    return await this.page.textContent(this.inteAmt);;
  }
}
