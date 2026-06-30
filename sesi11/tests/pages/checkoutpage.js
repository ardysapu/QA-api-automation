const CHECKOUT_LOCATORS = require('../locators/checkoutPage.locator');

class CheckoutPage {

  constructor(driver) {
    this.driver = driver;
  }

  async enterFirstName(firstName) {
    const input = await this.driver.findElement(
      CHECKOUT_LOCATORS.selectors.firstName
    );

    await input.sendKeys(firstName);
  }

  async enterLastName(lastName) {
    const input = await this.driver.findElement(
      CHECKOUT_LOCATORS.selectors.lastName
    );

    await input.sendKeys(lastName);
  }

  async enterPostalCode(postalCode) {
    const input = await this.driver.findElement(
      CHECKOUT_LOCATORS.selectors.postalCode
    );

    await input.sendKeys(postalCode);
  }

  async clickContinue() {
    const button = await this.driver.findElement(
      CHECKOUT_LOCATORS.selectors.continueButton
    );

    await button.click();
  }

  async clickFinish() {
    const button = await this.driver.findElement(
      CHECKOUT_LOCATORS.selectors.finishButton
    );

    await button.click();
  }

  async getSuccessMessage() {
    const text = await this.driver.findElement(
      CHECKOUT_LOCATORS.selectors.completeHeader
    );

    return await text.getText();
  }

}

module.exports = CheckoutPage;