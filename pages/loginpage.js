export class LoginPage {
    constructor(page) {
        this.page = page;
        this.signinButton = page.locator('[data-test="nav-sign-in"]');
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('[data-test="login-submit"]');
    }
}