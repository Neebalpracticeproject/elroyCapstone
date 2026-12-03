class BasePage {

  constructor(page) {

    this.page = page;

  }

  async navigateTo(path = '') {

    await this.page.goto(path);

  }

  async waitForToastNotification() {

    const toast = this.page.locator('.oxd-toast');

    await toast.waitFor({ state: 'visible', timeout: 10000 });

    return toast;

  }

}

module.exports = BasePage;