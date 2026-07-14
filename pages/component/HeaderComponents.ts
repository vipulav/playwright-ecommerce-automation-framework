import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class HeaderComponents extends BasePage {

    
    readonly amazonLogo : Locator;
    readonly greetingName: Locator;  
    readonly cart: Locator;  
    readonly searchbar: Locator; 
    readonly searchbutton : Locator;
    readonly myorder : Locator;
    readonly languageSelector : Locator;
    readonly deliveryLocation : Locator;
    readonly myaccount : Locator;
    
    constructor(page : Page)
    {
        super(page)
        this.amazonLogo = page.getByRole('link',{name:'Amazon.in Prime'});
        this.greetingName = page.getByText('Hello',{exact:false});
        this.myaccount= page.getByText('Account & Lists')
        this.cart = page.locator('#nav-cart-text-container .nav-line-2');
        this.searchbar = page.getByRole('searchbox',{name:'Search Amazon.in',exact:false});
        this.searchbutton = page.locator('#nav-search-submit-button');
        this.myorder= page.getByRole('link',{name:'Returns & Orders'});
        this.languageSelector = page.locator('.nav-line-2 div');
        this.deliveryLocation = page.locator('#glow-ingress-block #glow-ingress-line2');
    }

    async verifyHeaderLoaded():Promise<void>
    {
       await this.verifyVisible(this.amazonLogo);
       await this.verifyVisible(this.searchbar);
       await this.verifyVisible(this.cart);
    }

    async openHomepage():Promise<void>
    {
        await this.click(this.amazonLogo);
    }

    async verifysearchedText(productname : string):Promise<void>
    {
        let inputtext = await this.getInputValue(this.searchbar);
        expect(inputtext).toBe(productname);
    }



    async verifyUserLoggedIn():Promise<void>
    {
        await expect(this.greetingName).not.toHaveText('Hello, sign in');
    }

    async searchProduct(productname : string):Promise<void>
    {
        await this.fill(this.searchbar,productname)
        await this.click(this.searchbutton);
    }

    async openCart():Promise<void>
    {
        await this.click(this.cart);
    }

    async verifycarticonVisible()
    {
        await this.verifyVisible(this.cart);
    }

    async openAccountMenu():Promise<void>
    {
        await this.click(this.myaccount);
    }

    async getDeliveryLocation():Promise<string>
    {
       return await this.getText(this.deliveryLocation);
    }

    
}