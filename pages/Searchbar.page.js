const { expect } = require('@playwright/test');

class SearchPage {

    constructor(page) {

        this.page = page;

        
        this.searchInput = '#woocommerce-product-search-field-1';

        this.resultCount = '.woocommerce-result-count';
        this.noProductMessage = '.woocommerce-info';

    }

    
    async navigateToHomePage() {

        await this.page.goto('https://vaseegrahveda.com/');

    }

    
    async enterSearchText(searchText) {

        await this.page.locator(this.searchInput).fill(searchText);

    }

    
    async clickSearchButton() {

        await this.page
            .getByRole('button', { name: 'Search' })
            .first()
            .click();

    }


    async verifySearchResult(expectedResult) {

        
        if (expectedResult.includes('results')) {

            await expect(
                this.page.locator(this.resultCount)
            ).toContainText(expectedResult);

        }


        else {

            await expect(
                this.page.locator(this.noProductMessage)
            ).toContainText(expectedResult);

        }

    }

}

module.exports = { SearchPage };