import {Locator, Page} from '@playwright/test';

export class ProductDetailsPage{
    readonly page:Page;
    readonly addToCartButton:Locator;
    readonly productHeading:Locator;
  

    constructor(page:Page){
        this.page = page;
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.productHeading = page.locator('[data-test="product-name"]');
    }

    async clickAddToCartButton(){
        return await this.addToCartButton.click();
    }
    
}