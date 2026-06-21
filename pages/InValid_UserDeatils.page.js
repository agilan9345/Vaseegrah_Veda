// class VassiInValidData {
//     constructor(page) {
//        this.page = page;
//         this.lastName = page.locator('#billing_last_name');
//         this.address = page.locator('#billing_address_1');
//         this.city = page.locator('#billing_city');
//         this.postalCode = page.locator('#billing_postcode');
//         this.phone = page.locator('#billing_phone');

//         this.placeOrderBtn = page.locator('#place_order');

//         this.errorMessage = page.locator('ul.woocommerce-error li');
//     }

//     async fillCheckoutDetails(
//         firstName,
//         lastName,
//         address,
//         city,
//         postalCode,
//         phone
//     ) {
//         await this.firstName.fill(firstName);
//         await this.lastName.fill(lastName);
//         await this.address.fill(address);
//         await this.city.fill(city);
//         await this.postalCode.fill(postalCode);
//         await this.phone.fill(phone);
//     }

//     async clickPlaceOrder() {
//         await this.placeOrderBtn.click();
//     }

//     async getValidationMessage() {
//         return await this.errorMessage.first().textContent();
//     }
// }

// module.exports = { VassiInValidData };


