import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage.js';
import { HomePage } from '../pages/homepage.js';
// import { HandToolsPage } from '../pages/handtoolspage.js';
import dotenv from 'dotenv';
dotenv.config();

test('User can select hand tools after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
  
    //login process
    await page.goto(process.env.baseURL);
    await loginPage.login(
        process.env.loginemail,
        process.env.loginpassword
     );

    await expect(page.locator('[data-test="nav-menu"]')).toContainText('Manual Venus');
    await page.waitForTimeout(2000); 
    await homePage.categoryLink.click();
    await page.waitForTimeout(2000); 
    await homePage.handToolsLink.click();
    await page.waitForTimeout(2000); 


});
 
