const { expect } = require("@playwright/test");

class VassiValidCheckOut {
  constructor(page) {
    this.page = page;

    this.firstName = page.locator("#billing-first_name");
    this.lastName = page.locator("#billing-last_name");
    this.address = page.locator("#billing-address_1");
    this.city = page.locator("#billing-city");
    this.postalCode = page.locator("#billing-postcode");
    this.phone = page.locator("#billing-phone");
  }

  async userOnCheckOutPage() {
    await expect(this.page).toHaveURL("https://vaseegrahveda.com/checkout/");
  }

  async emailPresent() {
    await expect(this.page.locator('input[type="email"]')).toHaveValue(
      "Agilanmunisamy2003@gmail.com",
    );
  }
  async userDetails(firstName, lastName, address, city, postalCode, phone) {
    console.log("firstName:", firstName);
    console.log("lastName:", lastName);
    console.log("address:", address);
    console.log("city:", city);
    console.log("postalCode:", postalCode);
    console.log("phone:", phone);

    await this.page
      .locator("#billing-country")
      .selectOption({ label: "India" });
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.address.fill(address);
    await this.city.fill(city);
    await this.page
      .locator("#billing-state")
      .selectOption({ label: "Tamil Nadu" });
    await this.postalCode.fill(postalCode);
    await this.phone.fill(phone);
    await this.postalCode.fill(postalCode);

  }

  async validateCheckBox() {
    const checkBoxes = this.page.locator(
      ".wc-block-components-checkbox__input",
    );

    const count = await checkBoxes.count();

    for (let i = 0; i < count; i++) {
      const checkbox = checkBoxes.nth(i);

      if (!(await checkbox.isChecked())) {
        await checkbox.check();
      }
    }
  }

  async orderSummary() {
    await expect(this.page.getByText("Order summary")).toBeVisible();
  }

  async placeOrder() {
    await this.page.getByRole("button", { name: "Place Order" }).click();

    await expect(this.page).toHaveURL(
    'https://api.cashfree.com/checkout/'
);
  }
}

module.exports = { VassiValidCheckOut };
