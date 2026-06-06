const { When, Then } = require('@cucumber/cucumber');
const { VasiLogout } = require('../pages/Logout.page');

When('user clicks on account section', async function () {
    await this.vasiLogout.openAccountSection();
});

When('user clicks on logout button', async function () {
    await this.vasiLogout.clickLogout();
});

Then('user should be logged out successfully', async function () {
    await this.vasiLogout.verifyLogout();
});