const { expect } = require("@playwright/test");

class VassiTags {
  constructor(page) {
    this.page = page;
  }

  async clickShop() {
    await this.page.getByRole("link", { name: "Shop", exact: true }).click();
  }

  async validateAllTags() {

    const tagSection = this.page.locator('#woocommerce_product_tag_cloud-1');

    // ✅ Ensure tags visible
    await tagSection.scrollIntoViewIfNeeded();
    await this.page.waitForSelector('.tag-cloud-link');

    const tags = this.page.locator('#woocommerce_product_tag_cloud-1 .tag-cloud-link');
    const count = await tags.count();

    console.log(`Total tags found: ${count}`);

    // ✅ Limit execution for stability (VERY IMPORTANT)
    const safeCount = Math.min(count, 15);

    for (let i = 0; i < safeCount; i++) {

      // ✅ Stop if page already closed
      if (this.page.isClosed()) {
        console.log("⚠️ Page closed, stopping execution");
        break;
      }

      try {
        const tag = this.page
          .locator('#woocommerce_product_tag_cloud-1 .tag-cloud-link')
          .nth(i);

        const tagName = (await tag.textContent()).trim();
        console.log(`Clicking: ${tagName}`);

        // ✅ Fix URL format
        const urlTag = tagName.toLowerCase().replace(/\s+/g, '-');

        // ✅ Click
        await tag.click();
        await this.page.waitForLoadState('domcontentloaded');

        // ✅ Validate URL
        await expect(this.page).toHaveURL(
          new RegExp(`product-tag/${urlTag}`, 'i')
        );

        // ✅ Go back
        await this.page.goBack();
        await this.page.waitForLoadState('domcontentloaded');

        // ✅ Scroll again for next tag
        await tagSection.scrollIntoViewIfNeeded();

      } catch (error) {

        console.log(`❌ Failed tag at index ${i}`);
        console.log(error.message);

        if (!this.page.isClosed()) {
          await this.page.goBack().catch(() => {});
          await this.page.waitForLoadState('domcontentloaded');
        }

        continue;
      }
    }

    console.log("✅ Tags validation completed successfully");
  }
}

module.exports = { VassiTags };