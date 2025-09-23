import { test, expect } from '@playwright/test';
import { ImmidiateRentsAvai } from '../Pages/ImmidiateRent';

test.describe('Immediately Available for Rents', () => {

    test('Sort by features testing', async({page}) =>{
        const rentPage = new ImmidiateRentsAvai(page);
        await rentPage.goto();
        await rentPage.sort();
        expect(page.locator(rentPage.sortByList)).toHaveText(rentPage.priceLowHigh)
    })
 



});