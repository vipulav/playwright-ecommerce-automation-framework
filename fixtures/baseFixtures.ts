import {test as base} from '@playwright/test';
import { HomePage } from '../pages/Homepage';
import { OrderPage } from '../pages/OrderPage';
import { HeaderComponents } from '../pages/component/HeaderComponents';
import { AuthenticationPage } from '../pages/AuthenticationPage';
import { SearchResultPage } from '../pages/SearchResultPage';
import { CartPage } from '../pages/CartPage';

type PageFixtures = {
    homePage : HomePage;
    orderPage : OrderPage;
    headerComponents : HeaderComponents;
    authenticationPage : AuthenticationPage;
    searchresultPage : SearchResultPage;
    cartPage : CartPage;
    
}

export const test = base.extend<PageFixtures>({
    homePage : async ({page},use)=>{
        await use(new HomePage(page));
    },

    orderPage : async ({page},use)=>{
        await use(new OrderPage(page));
    },

    headerComponents : async({page},use)=>{
        await use(new HeaderComponents(page));
    },

     authenticationPage : async({page},use)=>{
        await use(new AuthenticationPage(page));
    },

    searchresultPage : async({page},use)=>{
        await use(new SearchResultPage(page));
    },

    cartPage : async({page},use)=>{
        await use(new CartPage(page));
    }
    
});

export {expect} from '@playwright/test';