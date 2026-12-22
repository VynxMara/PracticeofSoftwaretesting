import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage.js';
import dotenv from 'dotenv';
dotenv.config();

const loginemail = process.env.loginemail;
const loginpassword = process.env.loginpassword;
const baseURL = process.env.baseURL;

test('User is able to login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto(baseURL);
  await loginPage.signinButton.click();
  await loginPage.emailInput.fill(loginemail);
  await loginPage.passwordInput.fill(loginpassword);
  await loginPage.loginButton.click();
  await page.waitForTimeout(2000); 
   //await expect(loginPage.signinButton).toContainText('Manual Tester');
});