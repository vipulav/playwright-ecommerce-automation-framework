import { AuthenticationPage } from '../../pages/AuthenticationPage';
import { BasePage } from '../../pages/BasePage';
import { HomePage } from '../../pages/Homepage';
import { ProductDetailpage } from '../../pages/ProductDetailPage';
import { test, expect} from '/PlaywrightAutomation/Assignement-QA/fixtures/baseFixtures'

test.describe('Authentication Smoke Suite',()=>
{
    test.beforeEach('Load the Homepage',async({homePage})=>
    {
        await homePage.openHomepage();
        await homePage.verifyHomePageLoaded();
    });

    test.afterEach('Close the Page',async({page})=>
    {
        page.close();
    }
    );

    test('TC001 - Verify authenticated session is restored with automatic password re-authentication when required',
    {tag : ['@smoke', '@regression', '@sanity']},async({homePage,headerComponents,orderPage,authenticationPage})=>
    {
        //await homePage.openHomepage();
        //await homePage.verifyHomePageLoaded();
        await headerComponents.verifyHeaderLoaded();
        await headerComponents.verifyUserLoggedIn();
        await orderPage.openOrderPage();
        await authenticationPage.loginifRequired();
        await orderPage.verifyOrderPageLoaded(); 
        
          
         
    });

    test('TC002 - Verify user session persists after browser refresh throughout the shopping journey',
        {tag:['@smoke','@regression','@sanity']},async({homePage,headerComponents,searchresultPage})=>
        {
           // await homePage.openHomepage();
            await headerComponents.verifyUserLoggedIn();
            await headerComponents.searchProduct('Laptop');
            await searchresultPage.verifySearchPageLoaded();
            const ProductDetailPage = await searchresultPage.openFirstProduct();
            await ProductDetailPage.verifyProductDetailPageLoaded();
            await ProductDetailPage.refreshPage();
            await ProductDetailPage.header.verifyUserLoggedIn();
            await ProductDetailPage.verifyProductDetailPageLoaded(); 
            await ProductDetailPage.close();
        });
        
    test('TC003 - Verify authenticated session persists after Add to Cart navigation',
        {tag:['@sanity','@regression']},async({homePage,headerComponents,searchresultPage})=>
        {
            //await homePage.openHomepage();
            await headerComponents.verifyUserLoggedIn();
            await headerComponents.searchProduct('Laptop');
            await searchresultPage.verifySearchPageLoaded();
            const searchedProductTitle = await searchresultPage.getfirstProductTitle();
            console.log(searchedProductTitle);
            const ProductDetailPage = await searchresultPage.openFirstProduct();
            await ( ProductDetailPage).verifyProductDetailPageLoaded();
            const productDetailTitle = await ProductDetailPage.getproductTitle();
            console.log(productDetailTitle);
            await ProductDetailPage.verifyTextContains(productDetailTitle,searchedProductTitle);
            await  ProductDetailPage.clickAddtoCart();
            await ProductDetailPage.verifyproductaddedSuccessfully();
            const CartPage = await ProductDetailPage.openCartPage();
            await CartPage.verifyCartPageLoaded();
            await CartPage.addToCartPageProductTitle(searchedProductTitle);
            await  CartPage.removeCartProduct();
            //await CartPage.pause();
        });

        test('TC0004 Verify Product Price Consistency from Search Result → Product Details → Cart',
        {tag:['@regression','@E2E']},async({homePage,cartPage,authenticationPage,headerComponents,searchresultPage})=>
        {
           // await homePage.openHomepage();
            await headerComponents.searchProduct('Laptop');
            let firstProductTitle = await searchresultPage.getfirstProductTitle();
            let firstProductPrice = await searchresultPage.getfirstProductPrice();
            const ProductDetailpage = await searchresultPage.openFirstProduct();
            await ProductDetailpage.verifyProductDetailPageLoaded();
            let productTitle = await ProductDetailpage.getproductTitle();
            let productPrice = await ProductDetailpage.getProductPrice();
            await ProductDetailpage.verifyTextContains(firstProductPrice,productPrice);
            await ProductDetailpage.clickAddtoCart();
            const CartPage = await ProductDetailpage.openCartPage();
            let cartProductPrice = await CartPage.getCartProductPrice();
            let cartProductTitle = await CartPage.getCartProductTitle();
            await CartPage.verifyTextContains(productPrice,cartProductPrice);
        });
    
    });
        

