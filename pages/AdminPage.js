const { BasePage } = require('./BasePage');

class AdminPage extends BasePage {
  constructor(page) {
    super(page);
    this.adminMenu = page.getByRole('link', { name: 'Admin' });
    this.adminHeading = page.locator('h6').filter({ hasText: 'Admin' });
    this.users = page.getByRole('link', { name: 'Users' });
  }

  async open() {
    await this.adminMenu.click();
    await this.adminHeading.waitFor({ state: 'visible' });
  }

  async openUsers() {
    await this.users.click();
  }
}

module.exports = { AdminPage };
