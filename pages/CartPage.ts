import { Locator, expect, Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage{

   readonly cartpageTitle : Locator;
   readonly proceedtoBuy : Locator;
   readonly productList : Locator;
   readonly productTitle : Locator;
   readonly productListdecrementQuantity : Locator;
   readonly proudctListincrementQuantity : Locator;
   readonly productListspecificQuantity : Locator;
   readonly productListspecificInstock : Locator;
   readonly productListspecificproductPrice : Locator;
   readonly productListTotalPrice : Locator;
   readonly productListTotalQuantity : Locator;
   readonly productPrice : Locator;

    constructor(page : Page)
    {
        super(page);
        this.cartpageTitle = page.locator('.a-column.a-span12 h2');
        this.proceedtoBuy = page.locator("input[value='Proceed to checkout']");
        this.productList = page.locator("[data-name='Active Items'] .sc-list-item-content");
        this.productPrice = this.productList.locator('.a-price-whole');
        this.productTitle = this.productList.locator("span.sc-product-title");
        this.productListdecrementQuantity = this.productList.locator(".a-stepper-controls [data-action='a-stepper-decrement']");
        this.proudctListincrementQuantity = this.productList.locator(".a-stepper-controls [data-action='a-stepper-increment']");
        this.productListspecificQuantity = this.productList.locator(".a-stepper-controls [data-a-selector='inner-value']");
        this.productListspecificInstock = this.productList.locator("span[data-csa-c-content-id='availability']");
        this.productListspecificproductPrice = this.productList.locator(".a-price-whole");
        this.productListTotalPrice = page.locator("#activeCartViewForm [data-name='Subtotals'] #sc-subtotal-label-activecart");
        this.productListTotalQuantity = page.locator("#activeCartViewForm [data-name='Subtotals'] #sc-subtotal-amount-activecart");

    }


    async verifyCartPageLoaded():Promise<void>
    {
        await this.verifyVisible(this.cartpageTitle);
    }

    async removeCartProduct():Promise<void>
    {
        await this.click(this.productListdecrementQuantity);
    }

    async getCartProductTitle():Promise<string>
    {
        return this.getText(this.productTitle.first());
    }
    async getCartProductPrice():Promise<string>
    {
        return this.getText(this.productPrice.first());
    }

    async addToCartPageProductTitle(searchedProductTitle: string):Promise<void>
    {
        const productListscount = await this.productList.count();
        const productTitle = await this.productTitle;
        for(let i=0 ;i<productListscount;i++)
        {   
            let addtocartproductTitle = await productTitle.nth(i).textContent();
             
            if(addtocartproductTitle === searchedProductTitle )
            {
                console.log('product matched')
                return;   
            }
        }
    }

}