const { expect } = require("@playwright/test");

class VassiEmptyWishList {
  constructor(page) {
    this.page = page;
  }

  async clickWishList() {
    await this.page.locator(".header-wishlist").click();
  }

  async NoWishListFoundMessage() {
    await expect(
      this.page.locator(".woosw-popup-content-mid-message"),
    ).toHaveText("There are no products on the Wishlist!");
  }
  async returnback() {
    await this.page.goBack();
  }
}

module.exports = { VassiEmptyWishList };
