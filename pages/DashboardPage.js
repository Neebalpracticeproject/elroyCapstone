const BasePage = require('./BasePage');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.dashboardHeading = page
      .locator('.oxd-topbar-header-breadcrumb-module')
      .filter({ hasText: 'Dashboard' });
    this.profileMenu = page.locator('.oxd-userdropdown-tab');
  }
}

module.exports = DashboardPage;
