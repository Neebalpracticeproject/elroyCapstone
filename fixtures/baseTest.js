const { test: base, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const PimPage = require('../pages/PimPage');

const config = require('../config/config');

const test = base.extend({

  authenticatedPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(config.username, config.password);

    await use(page);

  },

  pimPage: async ({ authenticatedPage }, use) => {

    const pim = new PimPage(authenticatedPage);

    await use(pim);

  }

});

module.exports = { test, expect };