const { When } = require("@cucumber/cucumber");
const { VassiAddProduct } = require("../pages/AddCart.page");

When("user click the shop link in navbar", async function () {
  this.clickshop = new VassiAddProduct(this.page);
  await this.clickshop.ClickShopLink();
});

When("Add a product to the cart", async function () {
    await this.clickshop.AddProductToCart();
});
