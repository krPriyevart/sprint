import { Page } from '@playwright/test';

export class EmiCalculatorPage {
  page: Page;
  url: string;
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
    this.url = 'https://www.magicbricks.com/?reqFrom=OA'
  }
/*
#####################################################
###### EMI Calculator Page Object Moldel ############
#####################################################
*/
  async goto() {
    await this.page.goto(this.url);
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
    await this.page.locator(this.amtInput).hover();
    await this.page.locator(this.amtInput).fill(amount);
    await this.page.locator(this.amtInput).hover();
  }

async enterTenure(tenure: string) {
  // Click the input field to show the dropdown
  await this.page.locator(this.emiTenure).fill(tenure);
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
