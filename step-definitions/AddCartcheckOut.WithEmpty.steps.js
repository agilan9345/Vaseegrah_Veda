const{When, Then, setDefaultTimeout}=require('@cucumber/cucumber');
const {VassiEmptyCheckOut}=require ('../pages/AddCartcheckOut.WithEmpty.page');

setDefaultTimeout(180*1000);

When("user the cart page after adding a product", async function () {
    await this.VassiEmptyCheckOut.clickThecartBtn();

});

When("click the checkout button", async function () {
    await this.VassiEmptyCheckOut.clickCheckOutBtn();

});

When("check it redirect the order summary page", async function () {
    await this.VassiEmptyCheckOut.checkOutPage();

});

When("click proceed button", async function () {
    await this.VassiEmptyCheckOut.clickPlaceOrderBtn();

});

Then("User can see error message", async function () {
    await this.VassiEmptyCheckOut.erroemessage();

});
