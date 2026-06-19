const { When, Then } = require("@cucumber/cucumber");

const testData = require("../tests/testData.json");

When("user on checkout page", async function () {
  await this.VassiValidCheckOut.userOnCheckOutPage();
});

Then("Confirm the email is present in contact information", async function () {
  await this.VassiValidCheckOut.emailPresent();
});

When("user enter checkout details", async function () {
  const user = testData.valid_user;
  console.log("USER DATA =", user);
  await this.VassiValidCheckOut.userDetails(
  
    user.firstName,
    user.lastName,
    user.address,
    user.city,
    user.postalCode,
    user.phone

  );
});

When(
  "user click the both check box of Addition order information",
  async function () {
    await this.VassiValidCheckOut.validateCheckBox();
  },
);

When("user verifies order summary", async function () {
  await this.VassiValidCheckOut.orderSummary();
});

When("click the place order button the check out page", async function () {
  await this.VassiValidCheckOut.placeOrder();
});
