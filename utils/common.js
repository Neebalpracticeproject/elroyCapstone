async function expectVisible(locator, message) {
  await locator.waitFor({ state: 'visible' });
  console.log(message);
}
module.exports = { expectVisible };
