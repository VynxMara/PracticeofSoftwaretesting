import { test, expect } from '@playwright/test';

let loginemail = process.env.loginemail;
let loginpassword = process.env.loginpassword;
let baseURL = process.env.baseURL;

test('test', async ({ page }) => {
  await page.goto(baseURL);
  await page.locator('[data-test="nav-sign-in"]').click();
  await page.locator('[data-test="email"]').fill(loginemail);
  await page.locator('[data-test="password"]').fill(loginpassword);
  await page.locator('[data-test="login-submit"]').click();
   await expect(page.locator('[data-test="nav-menu"]')).toContainText('Manual Tester');
});