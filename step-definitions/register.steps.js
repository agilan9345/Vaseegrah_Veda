const { Give, When, Then } = require('@cucumber/cucumber');
const { VassiRegister } = require('../pages/Register.page');


When('click the sign or register', async function () {
    await this.VassiRegister.clicksign();

});


When('click the create a account', async function () {
    await this.VassiRegister.createAccount();

});



When('Enter you {string} in textbox', async function (email) {
    await this.VassiRegister.enterRegisterEmail(email);

});



When('click the register button', async function () {
    await this.VassiRegister.clickRegister();
});



Then('user on my account page', async function () {
    await this.VassiRegister.crossCheck();
});



Then('user should see register error message', async function () {
    await this.VassiRegister.existingEmail();
   
});