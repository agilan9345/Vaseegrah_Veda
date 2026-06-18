const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

const { VassiValidCheckOut } = require("../pages/CheckOut_With_Valid_Data.page");
const testData = require("../tests/testData.json");

let checkoutPage;

// ✅ Step 1
When("user on checkout page", async function () {
    checkoutPage = new VassiValidCheckOut(this.page);
    await checkoutPage.verifyCheckoutPage();
});


// ✅ Step 2
Then("Confirm the email is present in contact information", async function () {
    const email = await checkoutPage.getEmailValue();
    expect(email.length).toBeGreaterThan(0);
});


// ✅ Step 3 (IMPORTANT LOGIC HERE ✅)
When(
"user enter checkout details {string} {string} {string} {string} {string} {string} {string}",
async function (fName, lName, addr, city, state, postal, phone) {

    const valid = testData.valid_user;

    const formData = {
        firstName: fName || valid.firstName,
        lastName: lName || valid.lastName,
        address: addr || valid.address,
        city: city || valid.city,
        state: state || valid.state,
        postalCode: postal || valid.postalCode,
        phone: phone || valid.phone
    };

    await checkoutPage.fillForm(formData);
});


// ✅ Step 4
When("user verifies order summary", async function () {
    await checkoutPage.verifyOrderSummary();
});


// ✅ Step 5
When("click the place order button the check out page", async function () {
    await checkoutPage.clickPlaceOrder();
});


// ✅ Step 6 (Validation)
Then("user should see {string}", async function (expected) {

    if (expected === "Payment Page") {
        await expect(this.page).toHaveURL(/payment/);
    } else {
        const error = await checkoutPage.getErrorMessage();
        expect(error).toContain(expected);
    }
});
``