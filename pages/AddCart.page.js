const { expect } = require("@playwright/test");

class VassiAddProduct {
  constructor(page) {
    this.page = page;

    this.shopLink = page.getByRole("link", { name: "Shop", exact: true });
    this.addToCartButtons = page.locator(".add_to_cart_button");
    this.closeLocator = page.locator(".close-cart-side");
  }

  async ClickShopLink() {
    await this.shopLink.click();
  }

  async AddProductToCart() {
    await this.page.waitForSelector(".add_to_cart_button");

    await this.addToCartButtons.nth(0).click();
    await this.closeLocator.click();

    await this.addToCartButtons.nth(1).click();
    await this.closeLocator.click();

    await this.addToCartButtons.nth(2).click();
    await this.closeLocator.click();

    await this.addToCartButtons.nth(3).click();
    await this.closeLocator.click();

    //await this.page.locator('close-cart-side').click();
  }
}

module.exports = { VassiAddProduct };
