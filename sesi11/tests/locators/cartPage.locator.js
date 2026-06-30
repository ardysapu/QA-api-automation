const {By} = require('selenium-webdriver');

const CART_LOCATORS = {
  url: 'https://www.saucedemo.com/cart.html',

  selectors: {
    // Cart items
    cartItems: By.css('.cart_item'),

    // Item details
    itemName: (index) => By.css(`.cart_item:nth-child(${index + 2}) .inventory_item_name`),
    itemPrice: (index) => By.css(`.cart_item:nth-child(${index + 2}) .inventory_item_price`),

    // Actions
    removeButton: (index) => By.css(`.cart_item:nth-child(${index + 2}) .cart_button`),

    // Buttons
    checkoutButton: By.css('[data-test="checkout"]'),

    // Page elements
    title: By.css('.title'),
  }
};

module.exports = CART_LOCATORS;
