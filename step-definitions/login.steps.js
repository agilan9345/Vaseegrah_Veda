const { Given, When, Then } = require('@cucumber/cucumber');
const { VasiLogin } = require('../pages/Login.page');
``

Given('user on the E-commerce website home page', async function () {
    this.vasiLogin = new VasiLogin(this.page);
    await this.vasiLogin.openPageUrl();
});

When('user click the sign in or Register Button', async function () {
    await this.vasiLogin.clickSignIn();
});

When('Enter user {string} and {string}', async function (email, password) {
    await this.vasiLogin.enterEmailAndPswd(email, password);
});

When('click login button', async function () {
    await this.vasiLogin.clickLogin();
});

Then('Check your on the product page', async function () {
    await this.vasiLogin.ProductPage();
});

Then('check {string}', async function (errormessage) {
    await this.vasiLogin.invalidErrorMessage(errormessage);

});