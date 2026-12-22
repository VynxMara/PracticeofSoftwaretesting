export class LoginPage {
    constructor(page) {
        this.page = page;
        this.signinButton = page.locator('[data-test="nav-sign-in"]');
        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-submit"]');
    }

    async login(email, password) {
        await this.signinButton.click();
        await this.emailInput.fill(email);
        await this.page.waitForTimeout(2000);
        await this.passwordInput.fill(password);
        await this.page.waitForTimeout(2000);
        await this.loginButton.click();

    }
}