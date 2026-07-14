import {Page, Locator, expect} from '@playwright/test';
import { BasePage } from "./BasePage";
import { ROUTES } from '../config/route';

export class HomePage extends BasePage

{
    homepagetray : Locator;
    todaysDeal : Locator;
    customerService : Locator;
    bestSellers : Locator;
    newReleases : Locator;
    hambugerIcon : Locator;



    constructor(page : Page)
    {
        super(page);
        this.homepagetray = page.locator("div[data-csa-c-owner='Homepage']");
        this.todaysDeal = page.getByRole('link',{name:"Today's Deals"});
        this.customerService = page.getByRole('link',{name:"Customer Service"});
        this.bestSellers = page.getByRole('link',{name:"Bestsellers"});
        this.newReleases = page.getByRole('link',{name:"New Releases"});
        this.hambugerIcon = page.getByRole('button',{name:"Open All Categories Menu"});    
    }

    async openHomepage():Promise<void>
    {
        await this.navigate(ROUTES.HOME);
        await this.waitForPageLoad();
    }

    async verifyHomePageLoaded():Promise<void>
    {
        await this.verifyVisible(this.homepagetray.first());
    }

    async openTodaysDeal():Promise<void>
    {
        await this.click(this.todaysDeal);
    }

    async openNewReleases():Promise<void>
    {
        await this.click(this.newReleases);
    }

    async openHamburger():Promise<void>
    {
        await this.click(this.hambugerIcon);
    }

    async openCustomerServices():Promise<void>
    {
        await this.click(this.customerService);
    }
    
    async openBestSellers():Promise<void>
    {
        await this.click(this.bestSellers);
    }

    }

    


    

    

    
    

    

