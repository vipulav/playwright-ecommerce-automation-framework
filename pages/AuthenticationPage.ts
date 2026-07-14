import { Locator,expect,Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ROUTES } from "../config/route";
import { ENV } from "../config/env";

export class AuthenticationPage extends BasePage
{
    readonly signinTitle : Locator;
    readonly passwordField : Locator;
    readonly signinButton : Locator;

    constructor(page: Page)
    {
        super(page);
        this.signinTitle = page.getByRole('heading', { name: 'Sign in' });
        this.passwordField = page.locator('#ap_password');
        this.signinButton = page.locator('#signInSubmit');
    }

    async loginifRequired():Promise<void>
    {
        this.waitForPageLoad();
        const isSigninPage =   this.page.url().includes(ROUTES.SIGNIN);
        const isPasswordVisible = await this.passwordField.isVisible().catch(()=>false);
        console.log('before login')

        if(isPasswordVisible)
        {
            console.log('login in progress')
            //await this.verifyVisible(this.passwordField);
            await this.fill(this.passwordField,ENV.AMAZON_PASSWORD);
            await this.click(this.signinButton);
            await this.waitForPageLoad();
            console.log('login done')
        }
    }

   
    
}