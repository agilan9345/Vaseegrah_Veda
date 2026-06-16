const { expect } = require('@playwright/test');

class VassiEmptyCart {
    constructor(page) {
        this.page = page;
        this.cartIcon = page.locator('.cart-contents');
        this.emptyMessage = page.getByText('No products in the cart.');
        this.closeBtn = page.locator('.close-cart-side');
    }

    async clickcart() {
        await this.cartIcon.click();
    }

    async ExpectMessage(expectedText) {
        await expect(this.page.getByText(expectedText)).toBeVisible();
    }

    async clickclose() {
        await this.closeBtn.click();
    }
}

module.exports = { VassiEmptyCart };
``