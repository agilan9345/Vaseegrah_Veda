const { Given, When, Then } = require('@cucumber/cucumber');
const { SearchPage } = require('../pages/Searchbar.page');



Given('user is on vaseegrah veda home page', async function () {

   

    await this.SearchPage.navigateToHomePage();

});

When('user enters {string} in the search bar', async function (searchText) {

    await this.SearchPage.enterSearchText(searchText);

});

When('user clicks the search button', async function () {

    await this.SearchPage.clickSearchButton();

});

Then('{string} should be displayed', async function (expectedResult) {

    await this.SearchPage.verifySearchResult(expectedResult);

});