const { Given, When, Then } = require('@cucumber/cucumber');
const{VassiNavbar} = require ('../pages/navbar.page')
Given('user is on the home page', async function () {

    await this.VassiNavbar.openHomePage();

});

When(
    'user hovers over the All Categories menu should displayed all listed products',
    async function () {

        await this.VassiNavbar.getAllCategories();

    }
);

When(
    'user clicks the Shop page link should be redirected to the Shop page',
    async function () {

        await this.VassiNavbar.clickShop();

    }
);

When(
    'user clicks the Contact page link should be redirected to the Contact page',
    async function () {

        await this.VassiNavbar.clickContact();

    }
);

When(
    'user clicks the About page link should be redirected to the About page',
    async function () {

        await this.VassiNavbar.clickAbout();

    }
);

When(
    'user clicks the My Account page link should be redirected to the My Account page',
    async function () {

        await this.VassiNavbar.clickMyAccount();

    }
);

Then('again user on the home page', async function () {

    await this.VassiNavbar.goHomePage();

});