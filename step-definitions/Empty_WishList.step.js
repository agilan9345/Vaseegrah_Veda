const{When, Then} = require ('@cucumber/cucumber');
const{VassiEmptyWishList} = require ('../pages/Empty_WishList.page')

When("user click on the Empty WishList",async function () {
    this.emptywishlist = new VassiEmptyWishList(this.page);
    await this.emptywishlist.clickWishList();

});

Then("user should able see the message",async function () {
    await this.VassiEmptyWishList.NoWishListFoundMessage();

});

Then("goback to home page",async function () {
    await this.VassiEmptyWishList.returnback();

});
