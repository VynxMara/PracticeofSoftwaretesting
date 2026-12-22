import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginpage.js';
import dotenv from 'dotenv';

dotenv.config();

test('User can select hand tools after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await page.goto(process.env.baseURL);

    // Reuse the entire login process
    await loginPage.login(
        process.env.loginemail,
        process.env.loginpassword
    );

});