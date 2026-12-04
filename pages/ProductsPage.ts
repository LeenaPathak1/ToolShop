import {Locator, Page} from '@playwright/test';

export class ProductsPage{
    readonly page:Page;
    readonly searchResults : Locator;
    readonly noProductsFoundMessage : Locator;

    constructor(page:Page){
        this.page = page;
        this.searchResults = page.locator('a[href*="/product"]');
        this.noProductsFoundMessage = page.getByText("No products found");
    }

    async navigateToHomePage(){
        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
        await this.page.locator('[data-test*="product"]').first().waitFor({ state: 'visible' });
    }
    async checkCategory(category : string){
        await this.page.getByLabel(category,{exact:true}).check();
    }

     async uncheckCategory(category : string){
        await this.page.getByLabel(category,{exact:true}).uncheck();
    }

    async getSearchResultsText(){
        return await this.searchResults.allTextContents();
    }

    async getCategoryId(category: string){
        return await this.page.getByLabel(category).getAttribute('value');
    }

    async selectProduct(productName : string){
        return await this.page.getByRole('heading',{level:5, name : productName, exact: true}).click();
    }
}