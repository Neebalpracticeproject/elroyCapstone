const BasePage = require('./BasePage');

class LoginPage extends BasePage {

  constructor(page) {

    super(page);

    this.usernameInput = page.locator('input[name="username"]');

    this.passwordInput = page.locator('input[name="password"]');

    this.loginButton = page.locator('button[type="submit"]');

  }

  async login(username, password) {

    await this.navigateTo('/web/index.php/auth/login');

    await this.usernameInput.fill(username);

    await this.passwordInput.fill(password);

    await this.loginButton.click();

    await this.page.waitForURL('**/dashboard/index');

  }

}

module.exports = LoginPage;