// const { When, Then } = require('@cucumber/cucumber');
// const { expect } = require('@playwright/test');
// const { VassiInValidData } = require('../pages/InValid_UserDeatils.page');

// let invalidDataPage;

// When('user on the vv checkout page', async function () {
//     invalidDataPage = new VassiInValidData(this.page);
// });

// Then(
//     'check email text the email is present in contact information',
//     async function () {

//         const email = await this.page
//             .locator('.customer-email')
//             .textContent();

//         expect(email).toContain('agilan2472003@gmail.com');
//     }
// );

// When(
//     '{string} {string} {string} {string} {string} {string}',
//     async function (
//         firstName,
//         lastName,
//         address,
//         city,
//         postalCode,
//         phone
//     ) {

//         await invalidDataPage.fillCheckoutDetails(
//             firstName,
//             lastName,
//             address,
//             city,
//             postalCode,
//             phone
//         );
//     }
// );

// When('click the place order button', async function () {
//     await invalidDataPage.clickPlaceOrder();
// });

// Then(
//     'validation message {string} should be displayed',
//     async function (expectedMessage) {

//         const actualMessage =
//             await invalidDataPage.getValidationMessage();

//         expect(actualMessage.trim()).toContain(
//             expectedMessage
//         );
//     }
// );