const { Before, After, setDefaultTimeout } = require("@cucumber/cucumber");

setDefaultTimeout(180 * 1000);

const { chromium, firefox, webkit } = require("playwright");

const { VasiLogout } = require("../pages/Logout.page");
const { VassiRegister } = require("../pages/Register.page");
const { VassiNavbar } = require("../pages/navbar.page");
const { SearchPage } = require("../pages/Searchbar.page");
const { VassiEmptyCart } = require("../pages/Empty_Cart.page");
const { VassiEmptyWishList } = require("../pages/Empty_WishList.page");
const { VassiAddProduct } = require("../pages/AddCart.page");
const { VassiRemoveProduct } = require("../pages/RemoveProductInCart.page");
const { VassiTags } = require("../pages/CheckTagsProducts.page");
const { VassiEmptyCheckOut} = require("../pages/AddCartcheckOut.WithEmpty.page");
const { FilterProduct } = require("../pages/Product_Filter.page");
// const{VassiInValidData} = require ('../pages/InValid_UserDeatils.page');

const {
  VassiValidCheckOut,
} = require("../pages/CheckOut_With_Valid_Data.page");

const fs = require("fs");

Before(async function () {
  const browserName = process.env.BROWSER || "chromium";

  switch (browserName) {
    case "firefox":
      this.browser = await firefox.launch({ headless: false });
      break;

    case "webkit":
      this.browser = await webkit.launch({ headless: false });
      break;

    default:
      this.browser = await chromium.launch({ headless: false });
  }

  this.context = await this.browser.newContext({
    recordVideo: {
      dir: "reports/videos/",
      size: { width: 1280, height: 720 },
    },
  });

  this.page = await this.context.newPage();

  // Page Objects
  this.vasiLogout = new VasiLogout(this.page);
  this.VassiRegister = new VassiRegister(this.page);
  this.VassiNavbar = new VassiNavbar(this.page);
  this.SearchPage = new SearchPage(this.page);
  this.VassiEmptyCart = new VassiEmptyCart(this.page);
  this.VassiEmptyWishList = new VassiEmptyWishList(this.page);
  this.VassiAddProduct = new VassiAddProduct(this.page);
  this.VassiRemoveProduct = new VassiRemoveProduct(this.page);
  this.VassiTags = new VassiTags(this.page);
  this.VassiEmptyCheckOut = new VassiEmptyCheckOut(this.page);
  this.VassiValidCheckOut = new VassiValidCheckOut(this.page);
  // this.FilterProduct = new FilterProduct(this.page);
  // this.VassiInValidData = new VassiInValidData(this.page);
  
});

After(async function (scenario) {
  const videoPath = await this.page.video().path();

  // Capture screenshot for failed tests
  if (scenario.result.status === "FAILED") {
    await this.page.screenshot({
      path: `reports/screenshot/${scenario.pickle.name}.png`,
      fullPage: true,
    });

    console.log("Test Failed - Video Saved:", videoPath);
  }

  // Delete video for passed tests
  else {
    await this.page.close();

    if (fs.existsSync(videoPath)) {
      fs.unlinkSync(videoPath);

      console.log("Passed Test Video Deleted");
    }
  }

  await this.browser.close();
});
