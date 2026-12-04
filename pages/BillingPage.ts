import {Locator, Page} from '@playwright/test';

export class BillingPage{
    readonly page:Page;
    readonly countryDropdown:Locator;
    readonly postalCodeInput:Locator;
    readonly houseNumberInput:Locator;
    readonly streetAddressInput:Locator;
    readonly stateInput:Locator;
    readonly proceedToCheckoutButton:Locator;
    
    constructor(page:Page){
        this.page=page;
        this.countryDropdown = page.getByLabel('Country');
        this.postalCodeInput = page.getByPlaceholder('Your Postcode *');
        this.houseNumberInput = page.locator('[data-test="house_number"]');
        this.streetAddressInput = page.getByPlaceholder('Your Street *');
        this.stateInput = page.getByPlaceholder('State *');
        this.proceedToCheckoutButton = page.locator('[data-test="proceed-3"]');
    }


    async selectCountry(countryCode:string){
        await this.countryDropdown.selectOption({value:countryCode});
    }

    async enterPostalCode(postalCode:string){
        await this.postalCodeInput.fill(postalCode);
    }

    async enterHouseNumber(houseNumber:string){
        await this.houseNumberInput.fill(houseNumber);
    }

    async clickProceedToCheckoutButton(){
        return await this.proceedToCheckoutButton.click();
    }

}