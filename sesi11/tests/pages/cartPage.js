const CART_LOCATORS = require('../locators/cartPage.locator');

class CartPage {
  constructor(driver) {
    this.driver = driver;
  }

  async open() {
    await this.driver.get(CART_LOCATORS.url);
  }

  async getTitle() {
    const titleElement = await this.driver.findElement(CART_LOCATORS.selectors.title);
    return await titleElement.getText();
  }

  async getCartItems() {
    const items = [];
    const cartItems = await this.driver.findElements(CART_LOCATORS.selectors.cartItems);

    for (let i = 0; i < cartItems.length; i++) {
      const name = await this.driver.findElement(CART_LOCATORS.selectors.itemName(i + 1)).getText();
      const price = await this.driver.findElement(CART_LOCATORS.selectors.itemPrice(i + 1)).getText();
      items.push({ index: i + 1, name, price });
    }

    return items;
  }

  async getItemCount() {
    // Wait for URL to be cart page
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('cart.html');
    }, 5000);

    // Additional wait for items to render
    await this.driver.sleep(500);

    const items = await this.driver.findElements(CART_LOCATORS.selectors.cartItems);
    return items.length;
  }

  async removeItem(index) {
    const button = await this.driver.findElement(CART_LOCATORS.selectors.removeButton(index));
    await button.click();
  }

  async goToCheckout() {
    // Wait for cart page to be ready
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('cart.html');
    }, 5000);

    const button = await this.driver.findElement(CART_LOCATORS.selectors.checkoutButton);
    await this.driver.executeScript('arguments[0].click();', button);
  }
}

module.exports = CartPage;
