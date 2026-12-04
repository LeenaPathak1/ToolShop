import {Locator, Page} from '@playwright/test';

export class CheckoutOptionsPage{
    readonly page:Page;
    readonly continueAsGuestTab:Locator;
    readonly emailInput:Locator;  
    readonly firstNameInput:Locator;
    readonly lastNameInput:Locator;
    readonly checkoutAsGuestButton:Locator;
    readonly proceedToCheckoutButton:Locator;
    


    constructor(page:Page){
        this.page=page;
        this.continueAsGuestTab = page.getByRole('tablist').getByRole('tab',{name:'Continue as Guest'});
        this.emailInput = page.locator('#guest-email');
        this.firstNameInput = page.locator('#guest-first-name');
        this.lastNameInput = page.locator('#guest-last-name');
        this.checkoutAsGuestButton = page.locator('[data-test="guest-submit"]');
        this.proceedToCheckoutButton = page.locator('[data-test="proceed-2-guest"]');


    }

    async clickContinueAsGuestTab(){
        return await this.continueAsGuestTab.click();
    }

    async submitGuestCheckoutForm(email:string,firstName:string,lastName:string){
        await this.emailInput.fill(email);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.checkoutAsGuestButton.click();

    }

    async clickProceedToCheckoutButton(){
        return await this.proceedToCheckoutButton.click();
    }

   

}