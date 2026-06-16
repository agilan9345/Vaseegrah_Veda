const { expect } = require("@playwright/test");

class VassiRemoveProduct {
  constructor(page) {
    this.page = page;
  }

  async clickTheCart() {
    await this.page.locator(".cart-contents").click();
  }

  async removeProductFromCart() {
    const removeBtns = this.page.locator(".remove_from_cart_button");
    const count = await removeBtns.count();

    for (let i = 0; i < count; i++) {
      await removeBtns.first().waitFor({ state: "visible" });
      await removeBtns.first().click();

      await this.page.waitForTimeout(1000);
    }
  }
  async checkMessage() {
    await expect(this.page.getByText("No products in the cart.")).toBeVisible();
    await this.page.locator(".close-cart-side").click();
  }
}

module.exports = { VassiRemoveProduct };
