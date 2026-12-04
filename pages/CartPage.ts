import {Locator, Page} from '@playwright/test';

export class CartPage{
    readonly page:Page;
    readonly cartMenuButton:Locator;
    readonly proceedToCheckoutButton: Locator;

    constructor(page:Page){
        this.page=page;
        this.cartMenuButton = page.locator('[data-test="nav-cart"]');
        this.proceedToCheckoutButton = page.getByRole('button', { name: 'Proceed to Checkout' });
    }

    async clickCartMenuButton(){
        return await this.cartMenuButton.click();
    }

    async clickProceedToCheckoutButton(){
        return await this.proceedToCheckoutButton.click();
    }

    productQuantityInput(name: string) {
        return this.page.getByLabel(`Quantity for ${name}`);
    }
    
}