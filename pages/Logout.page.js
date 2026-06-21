const { expect } = require('@playwright/test');

class VasiLogout {
    constructor(page) {
        this.page = page;
    }

    async openAccountSection() {
        await this.page.locator('.content-admin').click();
    }

    async clickLogout() {
        await this.page.waitForTimeout(2000);

        await this.page.getByText('Log Out', { exact: true }).click();
    }

    async verifyLogout() {
        await expect(
            this.page.getByText('Sign In or Register')
        ).toBeVisible();
    }
}

module.exports = { VasiLogout };