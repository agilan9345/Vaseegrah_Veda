const { When, Then } = require('@cucumber/cucumber');
const { VassiEmptyCart } = require('../pages/Empty_Cart.page');

Then('user should be on the product page', async function () {
    // simple validation
    await this.page.waitForLoadState('networkidle');
});

When("user click on the cart", async function () {
    this.emptyCart = new VassiEmptyCart(this.page);   // ✅ create object
    await this.emptyCart.clickcart();
});

Then("message should be {string}", async function (message) {
    await this.emptyCart.ExpectMessage(message);
});

Then("user clicks the close button", async function () {
    await this.emptyCart.clickclose();
});