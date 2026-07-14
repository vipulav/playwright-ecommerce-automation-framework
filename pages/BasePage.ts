import { Locator,Page,expect } from "@playwright/test";

export class BasePage
{
    protected readonly page : Page;

    constructor(page : Page)
    {
        this.page = page;
    }

    //navigate to page
    async navigate(route : string): Promise<void>
    {
        await this.page.goto(route);
    }

    async click(locator : Locator): Promise<void>
    {
        await expect(locator).toBeVisible();
        await locator.click();
    }

    async firstelementClick(locator : Locator)
    {
        await  locator.first().click();
    }


    async fill(locator : Locator,value : string): Promise<void>
    {
        await expect(locator).toBeVisible();
        await locator.fill(value);
    }

    //verify Visible
    async verifyVisible(locator : Locator):Promise<void>
    {
        await expect(locator).toBeVisible();
    }

     async getText(locator: Locator):Promise<string>
    {
        return  (await locator.textContent())?.trim() || '';
        
    }

    async getInputValue(locator: Locator):Promise<string>
    {
        return (await locator.inputValue());
    }

    async verifyTextContains(actualText:string,expectedText:string):Promise<void>
    {
         expect(actualText).toContain(expectedText);
    }


    //wait till page load
    async waitForPageLoad():Promise<void>
    {
        await this.page.waitForLoadState('domcontentloaded');
        
    }

    async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
    }

    //get the current url
    async getCurrentURL()
    {
        return this.page.url()
    }

    //reload page
    async refreshPage():Promise<void>
    {
        await this.page.reload();
    }

    //Browser Back go back
    async goBack():Promise<void>
    {
        await this.page.goBack();
    }

    async goForward():Promise<void>
    {
        await this.page.goForward();
    }

    async pressEnter()
    {
        await this.page
    }

    async pause()
    {
        await this.page.pause();
    }

    async close()
    {
        await this.page.close();
    }


}