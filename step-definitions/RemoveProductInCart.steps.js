const { When, Then } = require("@cucumber/cucumber");
const { VassiRemoveProduct } = require("../pages/RemoveProductInCart.page");

When("user click the product cart page", async function () {
    await this.VassiRemoveProduct.clickTheCart();

});

When("click to remove all product in the product page", async function () {
        await this.VassiRemoveProduct.removeProductFromCart();

});

Then(
  "After remove all product user can able to see the message like no product like that", async function () {
        await this.VassiRemoveProduct.checkMessage();

  },
);
