import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ROUTES } from '../config/route';

export class OrderPage extends BasePage
{
    orderTitle : Locator;

    constructor(page : Page)
    {
        super(page);
        this.orderTitle = page.getByRole('heading',{name:'Your Orders',exact:true});
    }

    async openOrderPage():Promise<void>
    {
        await this.navigate(ROUTES.ORDERS);
       // await this.verifyVisible(this.orderTitle);
        console.log('opened the order page')
    }

    async verifyOrderPageLoaded():Promise<void>
    {
        await this.verifyVisible(this.orderTitle);
    }


}