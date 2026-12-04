import {expect} from '@playwright/test';
import {test} from '../../../fixtures/web/pageObjects';



test('Place order as guest @regression',async({page, productsPage,productDetailsPage,cartPage, checkoutOptionsPage, paymentPage, orderConfirmationPage, billingPage})=>{
    const toolCategoryId = await productsPage.getCategoryId("Hand Saw");
    expect(toolCategoryId, 'Hand Saw category id not found').toBeTruthy();
    const responsePromise = page.waitForResponse(response=>{
        const request = response.request();
        const postData = request.postData();
        const requestURL = new URL(response.url()); 
        return (
            response.request().method() === 'QUERY'
            && requestURL.pathname === '/products' 
            && postData?.includes(toolCategoryId!) === true
        );
    });
    
    const [response] = await Promise.all([
        responsePromise,
        productsPage.checkCategory("Hand Saw")
    ]);
    expect(response.ok()).toBe(true);

    await productsPage.selectProduct("Wood Saw");
    await expect(productDetailsPage.productHeading).toContainText("Wood Saw");
    await productDetailsPage.clickAddToCartButton();
    await cartPage.clickCartMenuButton();
    await expect(cartPage.productQuantityInput("Wood Saw")).toHaveValue('1');
    await cartPage.clickProceedToCheckoutButton();
    await checkoutOptionsPage.clickContinueAsGuestTab();
    await checkoutOptionsPage.submitGuestCheckoutForm("john.doe@example.com", "John", "Doe");
    await checkoutOptionsPage.clickProceedToCheckoutButton();
    await billingPage.selectCountry("US");
    await billingPage.enterPostalCode("12345");
    await billingPage.enterHouseNumber("123");
    await expect( billingPage.stateInput).not.toHaveValue("");
    await expect(billingPage.streetAddressInput).not.toHaveValue('');
    await billingPage.clickProceedToCheckoutButton();
    await paymentPage.selectPaymentMethod("Cash on Delivery");
    await paymentPage.clickCheckPaymentButton();
    await expect(paymentPage.paymentSuccessMessage).toBeVisible();
    await paymentPage.clickConfirmButton();
    await expect(orderConfirmationPage.orderConfirmationMessage).toContainText('Thanks for your order!');

})
