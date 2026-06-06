const { expect } = require('@playwright/test');

class VasiLogin {
    constructor(page) {
        this.page = page;
    }
    async openPageUrl() {
        await this.page.goto('https://vaseegrahveda.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 10000
        });
    }
    async clickSignIn() {
        await this.page.getByRole('link', { name: /sign/i }).click();
    }

    async enterEmailAndPswd(email, password) {
        await this.page.getByPlaceholder('Username').fill(email);
        await this.page.getByPlaceholder('Password').fill(password);
    }
    async clickLogin() {
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

    async ProductPage() {
        await expect(this.page).toHaveURL('https://vaseegrahveda.com/');
    }

    async invalidErrorMessage(errormessage) {
        const error = this.page.locator('text=Wrong username or password. Please try again!!!');
        await expect(error).toBeVisible();
    }
}

module.exports = { VasiLogin }