const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const CartPage = require('../pages/cartPage');
const CheckoutPage = require('../pages/checkoutPage');
const ScreenshotPage = require('../pages/screenshotPage');

const ENV = require('../../config/env');


describe('SauceDemo Checkout Tests', function () {
  this.timeout(30000); 
   const options = new chrome.Options();

  options.addArguments(
    "--guest",
    "--incognito",
    "--disable-notifications",
    "--disable-popup-blocking",
    "--disable-features=PasswordLeakDetection,PasswordManagerOnboarding"
  );

beforeEach(async function () {
    this.driver = await new Builder()
      .forBrowser('chrome').setChromeOptions(options)
      .build();

   this.loginPage = new LoginPage(this.driver);
    this.productsPage = new ProductsPage(this.driver);
    this.cartPage = new CartPage(this.driver);
    this.checkoutPage = new CheckoutPage(this.driver);
    this.screenshotPage = new ScreenshotPage(this.driver);
  });

  afterEach(async function () {
    if (this.driver) {
      await this.driver.quit();
    }
  });

it ('check out', async function() {
  this.timeout(30000); 

 const { loginPage, productsPage, screenshotPage,cartPage , checkoutPage } = this;
  const { username, password } = ENV.users.valid;

await loginPage.open();
await loginPage.enterUsername(username);
await loginPage.enterPassword(password);
await loginPage.clickLoginButton();

await productsPage.addProductToCart(1);
console.log("5. Add product");
await productsPage.goToCart();
console.log("Masuk cart");

await cartPage.goToCheckout();
console.log("Klik checkout");

await checkoutPage.enterFirstName("Ardi");
console.log("Isi first name");
await checkoutPage.enterLastName("Saputra");
await checkoutPage.enterPostalCode("29461");
await checkoutPage.clickContinue();
await checkoutPage.clickFinish();

});


});