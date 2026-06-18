const { When, Then } = require("@cucumber/cucumber");
const { VassiTags } = require("../pages/CheckTagsProducts.page");


When("user click the shop link vv home page", async function () {
    await this.VassiTags.clickShop();

});

When("click all tags check the relavent product is visible",async function () {
    await this.VassiTags.validateAllTags();

});
