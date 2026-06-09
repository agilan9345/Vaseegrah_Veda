const { expect } = require('@playwright/test');

class VassiNavbar {

    constructor(page) {

        this.page = page;

    }

    async openHomePage() {

        await this.page.goto('https://vaseegrahveda.com/');

    }

    async getAllCategories() {

        // Hover All Categories
        await this.page
            .locator('.title', { hasText: 'All Categories' })
            .hover();

        // Get category list only
        const categories = await this.page
            .locator('.product-categories li')
            .allTextContents();

        console.log("========= CATEGORY LIST =========");

        for (const category of categories) {

            const categoryName = category.trim();

            if (categoryName !== '') {

                console.log(categoryName);

            }
        }
    }

    async clickShop() {

        await this.page
            .locator('a:has-text("Shop")')
            .first()
            .click();

        await expect(this.page).toHaveURL(
            'https://vaseegrahveda.com/shop/'
        );
    }

    async clickContact() {

        await this.page
            .locator('a:has-text("Contact")')
            .first()
            .click();

        await expect(this.page).toHaveURL(
            'https://vaseegrahveda.com/contact/'
        );
    }

    async clickAbout() {

        await this.page
            .locator('a:has-text("About")')
            .first()
            .click();

        await expect(this.page).toHaveURL(
            'https://vaseegrahveda.com/about/'
        );
    }

    async clickMyAccount() {

        await this.page
            .locator('a:has-text("My account")')
            .first()
            .click();

        await expect(this.page).toHaveURL(
            'https://vaseegrahveda.com/my-account/'
        );
    }

    async goHomePage() {

        await this.page.goto('https://vaseegrahveda.com/');

    }

}

module.exports = { VassiNavbar };