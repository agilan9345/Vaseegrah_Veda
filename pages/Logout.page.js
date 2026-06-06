const { expect } = require('@playwright/test');

class VasiLogout {

    constructor(page) {
        this.page = page;
    }

    async openAccountSection() {

        // Hover account section
        await this.page.locator('.site-header-account').hover();

        // Wait a little for dropdown animation
        await this.page.waitForTimeout(2000);
    }

    async clickLogout() {

        // Click visible logout option
        await this.page.locator('a.tips:has-text("Log Out")').click();

    }

    async verifyLogout() {

        await expect(
            this.page.getByRole('button', { name: /sign/i })
        ).toBeVisible();

    }
}

module.exports = { VasiLogout };