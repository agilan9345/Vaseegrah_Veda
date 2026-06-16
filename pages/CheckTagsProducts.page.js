const { expect } = require("@playwright/test");

class VassiTags {
  constructor(page) {
    this.page=page;
  }

  async clickShop() {
   

  await this.page.getByRole("link", { name: "Shop", exact: true }).click();
}
  


  async clickTags() {
    const alltagsLocator = this.page.locator("//a[contains(@class,'tag-cloud-link')]", );

    const count = await alltagsLocator.count();

    for (let i = 0; i < count; i++) {
      const tag = alltagsLocator.nth(i);

      const tagName = (await tag.textContent()).trim();
      console.log("Clicking tag:", tagName);

      await tag.click();

      // ✅ Wait for navigation
      await this.page.waitForLoadState("networkidle");

      // ✅ Validate tag text is present on the page
      await expect(this.page.locator(`text=${tagName}`)).toBeVisible();

      console.log(`✅ Verified tag page for: ${tagName}`);

      // ✅ Go back to tags list
      await this.page.goBack();
      await this.page.waitForLoadState("networkidle");
    }
  }
}

module.exports = { VassiTags };
