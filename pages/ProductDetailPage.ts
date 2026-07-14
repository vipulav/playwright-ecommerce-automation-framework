import { Locator, expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { HeaderComponents } from "./component/HeaderComponents";
import { AuthenticationPage } from "./AuthenticationPage";
import { CartPage } from "./CartPage";

export class ProductDetailpage extends BasePage {

    readonly pdTitle : Locator;
    readonly pdPrice : Locator;
    readonly pdAvailability : Locator;
    readonly pdSponsered : Locator;
    readonly pdaddtoCart :Locator;
    readonly pdBuyNow : Locator;
    readonly pdQuanity : Locator;
    readonly pdPopupProductAddedText : Locator;
    readonly pdPopuptCartButton : Locator;
    readonly pdPopupTotalCartItemsCount : Locator;
    readonly pdPopupCloseButton : Locator;
    readonly header : HeaderComponents;
    readonly authentication : AuthenticationPage;
    readonly domvisible : Locator;

    constructor(page : Page)
    {
        super(page);
        this.header = new HeaderComponents(page);
        this.authentication = new AuthenticationPage(page);
        this.pdTitle = page.locator('#titleSection #productTitle');
        this.pdPrice = page.locator('.inemi-amount');
        this.pdPrice = page.locator('.price-line-wrapper .a-price-whole');
        this.pdAvailability = page.locator('#availability span');
        this.pdSponsered = page.locator('#ape_Detail_desktop-detail-ilm_desktop_placement_Feedback').getByText('Sponsored');
        this.pdaddtoCart = page.locator("input[name='submit.add-to-cart']");
        this.pdBuyNow = page.locator("input[title='Buy Now']");
        this.pdQuanity = page.locator("select[name='quantity']");
        this.pdPopupProductAddedText = page.locator('.attach-base-atc-success .a-text-bold');
        this.pdPopuptCartButton = page.locator('.attach-primary-cart-button');
        this.pdPopupTotalCartItemsCount = page.locator('.attach-cart-subtotal');
        this.pdPopupCloseButton = page.locator('.attach-close-button');
        this.domvisible = page.locator('#hctp-attach-side-sheet');
    }


    async verifyProductDetailPageLoaded():Promise<void>
    {
        await this.verifyVisible(this.pdTitle);
    
    }

    async getProductPrice():Promise<string>
    {
       return await this.getText(this.pdPrice);

    }

    async verifydomvisible():Promise<void>
    {
        await this.verifyVisible(this.domvisible);
    }

    async clickBuyNow():Promise<void>
    {
        await this.click(this.pdBuyNow);
    }

    async clickAddtoCart():Promise<void>
    {
        await this.scrollToElement(this.pdaddtoCart.last());
        //await this.verifyVisible(this.pdaddtoCart.last());
        await this.click(this.pdaddtoCart.last());
    }

    async verifyproductaddedSuccessfully():Promise<void>
    {   
        await this.waitForPageLoad();
        await this.verifyVisible(this.pdPopupProductAddedText);
    }

    async getproductTitle():Promise<string>
    {
        return await this.getText(this.pdTitle);
    }

    async openCartPage():Promise<CartPage>
    {
        await this.waitForPageLoad();
        await this.click(this.pdPopuptCartButton);
        await this.waitForPageLoad();
        return new CartPage(this.page);
    }

    

}