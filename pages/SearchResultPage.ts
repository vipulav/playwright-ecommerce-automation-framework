import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ProductDetailpage } from "./ProductDetailPage";

export class SearchResultPage extends BasePage{

    readonly trendingNowTray : Locator;
    readonly productCards : Locator;
    readonly productaddtoCart : Locator;
    readonly productTitle : Locator;
    readonly productPrice : Locator;
    readonly productPrime : Locator;
    readonly productSponsored : Locator;
    readonly srfirstproductTitle: String | undefined;
    
    

    constructor(page: Page)
    {
        super(page);
        let srfirstproductTitle = '';
        //this.newPage = this.newPage;
        this.trendingNowTray = page.locator('.a-section .sg-col-inner .puis-card-container');
        this.productCards = page.locator('.desktop-list-view.puis-card-border');
        this.productaddtoCart = this.productCards.locator('.a-button-text');
        this.productTitle = this.productCards.locator('.a-link-normal.s-line-clamp-2');
        this.productPrice = this.productCards.locator('[data-a-size="xl"]');
        this.productPrime = this.productCards.locator('.desktop-list-view.puis-card-border .a-column.a-span12 .a-icon');
        this.productSponsored = this.productCards.locator('.puis-label-popover-default .a-color-secondary');
    }

    async verifySearchPageLoaded():Promise<void>
    {
        this.verifyVisible(this.productCards.first());
    }

    async getfirstProductPrice():Promise<string>
    {
        return await this.getText(this.productPrice.first());
    }

    async getfirstProductTitle():Promise<string>
    {
        return await this.getText(this.productTitle.first());
    }

    async openFirstProduct():Promise<ProductDetailpage>
    {
        let srfirstproductTitle = this.getText(this.productTitle.first());
        console.log(srfirstproductTitle);
        const [newPage ] : any= await Promise.all([
            this.page.context().waitForEvent('page'),
            this.click(this.productTitle.first())
        ])
            await newPage.waitForLoadState('domcontentloaded')
            return new ProductDetailpage(newPage);

    }

}