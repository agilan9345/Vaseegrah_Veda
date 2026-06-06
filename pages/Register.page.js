const { expect } = require('@playwright/test')
class VassiRegister {
    constructor(page) {
        this.page = page;
    }

    async clicksign() {
        await this.page.getByRole('link', { name: /sign/i }).click();
    }
    async createAccount() {
        await this.page.getByRole('link', { name: 'Create an Account' }).click();
        await expect(this.page).toHaveURL('https://vaseegrahveda.com/my-account/');
    }

    async enterRegisterEmail(email) {
        await this.page.getByPlaceholder('Enter your email...').fill(email);
    }
    async clickRegister() {
        await this.page.getByRole('button', { name: 'Register' }).click();
    }

    async crossCheck() {
        await expect(this.page).toHaveURL('https://vaseegrahveda.com/my-account/');
    }

    async existingEmail() {
        await this.page.locator('.woocommerce-error');

    }

}

module.exports = { VassiRegister };