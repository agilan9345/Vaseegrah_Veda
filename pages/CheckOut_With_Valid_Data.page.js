class VassiValidCheckOut {
    constructor(page) {
        this.page = page;

        // ✅ Locators
        this.emailField = "input[type='email']";

        this.firstName = "#firstName";
        this.lastName = "#lastName";
        this.address = "#address";
        this.city = "#city";
        this.state = "#state";
        this.postalCode = "#postalCode";
        this.phone = "#phone";

        this.orderSummary = "text=Order Summary";
        this.placeOrderBtn = "button:has-text('Place Order')";

        // Generic error locator
        this.errorMessage = "text=Please enter";
    }

    async verifyCheckoutPage() {
        await this.page.waitForURL(/checkout/);
    }

    async getEmailValue() {
        return await this.page.locator(this.emailField).inputValue();
    }

    async fillForm(data) {
        await this.page.fill(this.firstName, data.firstName);
        await this.page.fill(this.lastName, data.lastName);
        await this.page.fill(this.address, data.address);
        await this.page.fill(this.city, data.city);
        await this.page.fill(this.state, data.state);
        await this.page.fill(this.postalCode, data.postalCode);
        await this.page.fill(this.phone, data.phone);
    }

    async verifyOrderSummary() {
        await this.page.locator(this.orderSummary).waitFor();
    }

    async clickPlaceOrder() {
        await this.page.click(this.placeOrderBtn);
    }

    async getErrorMessage() {
        return await this.page.locator(this.errorMessage).first().textContent();
    }
}

module.exports = { VassiValidCheckOut };
