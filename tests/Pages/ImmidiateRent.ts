import { Page } from '@playwright/test';

export class ImmidiateRentsAvai{
    page: Page;
    readonly rent: string;
    readonly popChoise: string;
    readonly drop: string;
    readonly imiAvai: string;
    readonly sortBy: string;
    readonly sortByList: string;
    readonly priceLowHigh: string;
    readonly cards: string;

    constructor(page : Page){
        this.page = page;
        this.rent = 'Rent';
        this.drop = '.drop-call';
        this.popChoise = 'Popular Choices';
        this.imiAvai = 'Immediately Available'
        this.sortBy = '.mb-srp__tabs__sortby'
        this.sortByList = '.mb-srp__tabs__sortby__dd__list .mb-srp__tabs__sortby__dd__list--item'
        this.priceLowHigh = 'Price - High to Low'
        this.cards = '.mb-srp__card--title' 
    }

    async goto() {
    await this.page.goto('https://www.magicbricks.com/?reqFrom=OA');
    await this.page.waitForTimeout(3000); // Wait for error to render
    await this.page.getByRole('link',{name:this.rent}).first().click();
    await this.page.waitForTimeout(1500); // Wait for error to render
    await this.page.locator(this.drop,{hasText:this.popChoise}).getByRole('link',{name:this.imiAvai}).hover()
    await this.page.waitForTimeout(1500); // Wait for error to render
    // Wait for the new page (tab) when clicking EMI Calculator
    const [newPage] = await Promise.all([
    this.page.context().waitForEvent('page'), // wait for a new page to open
    this.page.locator(this.drop,{hasText:this.popChoise}).getByRole('link',{name:this.imiAvai}).click()
  ]);

  // Bring focus to the new page
  await newPage.bringToFront();
    this.page = newPage;
  await this.page.waitForSelector(this.sortBy);
  }
  async sort(){
    await this.page.locator(this.sortBy).hover();
    await this.page.locator(this.sortBy).click();
    await this.page.waitForTimeout(1000); // Wait for error to render
    await this.page.locator(this.sortByList).nth(2).hover();
    await this.page.locator(this.sortByList).nth(2).click();
  }
}