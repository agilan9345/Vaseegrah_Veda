const { Before, After } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const { setDefaultTimeout } = require('@cucumber/cucumber');

const { VasiLogout } = require('../pages/Logout.page');
const { VassiRegister } = require('../pages/Register.page');
const{VassiNavbar} = require('../pages/navbar.page');
const { SearchPage } = require('../pages/Searchbar.page');
setDefaultTimeout(60 * 1000);

Before(async function () {

  const browserName = process.env.BROWSER || 'chromium';

  switch (browserName) {

    case 'firefox':
      this.browser = await firefox.launch({ headless: false });
      break;

    case 'webkit':
      this.browser = await webkit.launch({ headless: false });
      break;

    default:
      this.browser = await chromium.launch({ headless: false });
  }

  this.context = await this.browser.newContext({

    recordVideo: {
      dir: 'reports/videos/',
      size: { width: 1280, height: 720 }
    }

  });

  this.page = await this.context.newPage();

  // Logout Page Object
  this.vasiLogout = new VasiLogout(this.page);

  // Register Page Object
  this.VassiRegister = new VassiRegister(this.page);

  this.VassiNavbar = new VassiNavbar(this.page);

  this.SearchPage =new SearchPage(this.page);

});

After(async function (scenario) {

  if (scenario.result.status === 'FAILED') {

    await this.page.screenshot({
      path: `reports/screenshot/${scenario.pickle.name}.png`,
      fullPage: true,
    });

  }

  await this.browser.close();

});