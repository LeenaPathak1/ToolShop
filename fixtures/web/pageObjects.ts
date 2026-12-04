import{test as base} from '@playwright/test';
import {ProductsPage} from '../../pages/ProductsPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutOptionsPage } from '../../pages/CheckoutOptionsPage';
import { PaymentPage } from '../../pages/PaymentPage';
import { OrderConfirmationPage } from '../../pages/OrderConfirmationPage';
import { BillingPage } from '../../pages/BillingPage';

type PageObjectFixtures = {
    productsPage:ProductsPage;
    productDetailsPage:ProductDetailsPage;
    cartPage:CartPage;
    checkoutOptionsPage:CheckoutOptionsPage;
    paymentPage:PaymentPage;
    orderConfirmationPage:OrderConfirmationPage;
    billingPage:BillingPage;

}

export const test = base.extend<PageObjectFixtures>({
    productsPage : async({page},use)=>{
        const productsPage = new ProductsPage(page);
        await productsPage.navigateToHomePage();
        await use(productsPage);
    },
    productDetailsPage : async({page},use)=>{
        const productDetailsPage = new ProductDetailsPage(page);
        await use(productDetailsPage);
    },
    cartPage : async({page},use)=>{
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkoutOptionsPage : async({page},use)=>{
        const checkoutOptionsPage = new CheckoutOptionsPage(page);
        await use(checkoutOptionsPage);
    },
    billingPage : async({page},use)=>{
        const billingPage = new BillingPage(page);
        await use(billingPage);
    },
    paymentPage : async({page},use)=>{
        const paymentPage = new PaymentPage(page);
        await use(paymentPage);
    },
    orderConfirmationPage : async({page},use)=>{
        const orderConfirmationPage = new OrderConfirmationPage(page);
        await use(orderConfirmationPage);
    },
});

