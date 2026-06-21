// const { expect } = require("@playwright/test");

// class FilterProduct {
//   constructor(page) {
//     this.page = page;

//     this.shopLink = page.locator('a:has-text("Shop")').first();
//     this.sortDropdown = page.locator('select[name="orderby"]');
//     this.productPrices = page.locator(
//       ".woocommerce-Price-amount bdi"
//     );
//   }

//   async openEcommPage() {
//     await this.page.goto("https://vaseegrahveda.com/");
//   }

//   async ClickShopLink() {
//     await this.shopLink.click();
//   }

//   async LowToHigh() {
//     await this.sortDropdown.selectOption("price");

//     await this.page.waitForLoadState("networkidle");
//   }

//   async priceCheck() {
//     const priceTexts = await this.productPrices.allTextContents();

//     console.log("Price Texts:", priceTexts);

//     const prices = priceTexts
//       .map(price =>
//         Number(
//           price
//             .replace("₹", "")
//             .replace(/,/g, "")
//             .trim()
//         )
//       )
//       .filter(price => !isNaN(price));

//     console.log("Prices:", prices);

//     for (let i = 0; i < prices.length - 1; i++) {
//       console.log(
//         `Comparing ${prices[i]} <= ${prices[i + 1]}`
//       );

//       expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
//     }

//     console.log(
//       "All product prices are sorted from Low to High."
//     );
//   }
// }

// module.exports = { FilterProduct };