const { expect } = require("@playwright/test");

class VassiEmptyCheckOut {
  constructor(page) {
    this.page = page;
  }

  async clickThecartBtn() {
    //this.cart=new VassiEmptyCheckOut(this.page);
    await this.page.locator(".cart-contents").click();
  }
  async clickCheckOutBtn() {
    await this.page.getByRole('link', { name: 'Checkout' }).click();
  }

  async checkOutPage() {
    await expect(this.page.getByText("Order summary")).toBeVisible();

    await expect(this.page).toHaveURL(/checkout/);
  }
  async clickPlaceOrderBtn(){
    await this.page.getByRole('button',{name:'Place Order'}).click();
  }


  async erroemessage(){

    const countryDropdown = this.page.locator("#billing-country");

  if (!(await countryDropdown.isVisible())) {
    console.log("Saved address found. Skip address entry.");
    return;
  }
    await expect(this.page.locator('#validate-error-billing_first_name')).toContainText('Please enter a valid first name');
    await expect(this.page.locator('#validate-error-billing_last_name')).toContainText('Please enter a valid last name');
    await expect(this.page.locator('#validate-error-billing_address_1')).toContainText('Please enter a valid address');
    await expect(this.page.locator('#validate-error-billing_city')).toContainText('Please enter a valid city');
    await expect(this.page.locator('#validate-error-billing-state')).toContainText('Please enter a valid state/county');
    await expect(this.page.locator('#validate-error-billing_postcode')).toContainText('Please enter a valid postal code');
    await expect(this.page.locator('#validate-error-billing_phone')).toContainText('Please enter a valid phone');
  }


                    

  }


module.exports = { VassiEmptyCheckOut };
