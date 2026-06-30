const { By } = require('selenium-webdriver');

const CHECKOUT_LOCATORS = {
  selectors: {
    firstName: By.id('first-name'),
    lastName: By.id('last-name'),
    postalCode: By.id('postal-code'),

    continueButton: By.id('continue'),
    finishButton: By.id('finish'),

    completeHeader: By.className('complete-header')
  }
};

module.exports = CHECKOUT_LOCATORS;