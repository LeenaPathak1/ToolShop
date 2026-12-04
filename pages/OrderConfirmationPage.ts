import {Locator, Page} from '@playwright/test';

export class OrderConfirmationPage{
    readonly page:Page;
    readonly orderConfirmationMessage:Locator;
  
    
    constructor(page:Page){
        this.page=page;
        this.orderConfirmationMessage = page.locator('#order-confirmation');
        
    }
   
}