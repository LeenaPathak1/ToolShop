import {Locator, Page} from '@playwright/test';

export class PaymentPage{
    readonly page:Page;
    readonly paymentMethodDropdown:Locator;
    readonly checkPaymentButton:Locator;
    readonly paymentSuccessMessage:Locator;
    readonly confirmButton:Locator;
 
    
    constructor(page:Page){
        this.page=page;
        this.paymentMethodDropdown = page.getByLabel('Payment Method');
        this.checkPaymentButton = page.getByRole('button', { name: 'Check Payment' });
        this.paymentSuccessMessage = page.getByText('Payment was successful');
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    }

    async selectPaymentMethod(paymentMethod:string){
        await this.paymentMethodDropdown.selectOption(paymentMethod);
    }

    async clickCheckPaymentButton(){
        await this.checkPaymentButton.click();
    }

    async clickConfirmButton(){    
        await this.confirmButton.click();
    }
}