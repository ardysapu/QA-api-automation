const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Google Search Test', function () {
    let driver;

// before(async function () {
//     driver = await new Builder().forBrowser('chrome').build();
// });

// after(async function () {
//     await driver.quit();
// });

    it(' SauceDemo Login dan Sort Z-A', async function () {

    options = new chrome.Options();
    driver = await new Builder().forBrowser('chrome').build();

    await driver.get('https://www.saucedemo.com');
    const title = await driver.getTitle();

    assert.strictEqual(title, 'Swag Labs');

    let inputUsername = await driver.findElement(By.css('[data-test="username"]'));
    let inputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'));
    let buttonLogin = await driver.findElement(By.id('login-button'));

    await inputUsername.sendKeys('standard_user');
    await inputPassword.sendKeys('secret_sauce');
    await buttonLogin.click();

    let buttonCart = await driver.wait(
        until.elementLocated(By.xpath('//*[@data-test="shopping-cart-link"]')),
        10000
    );

    await driver.wait(until.elementIsVisible(buttonCart), 5000);

    let textAppLogo = await driver.findElement(By.className('app_logo'));
    let logoText = await textAppLogo.getText();

    assert.strictEqual(logoText, 'Swag Labs');

    // SORT Z-A
let sortProduct = await driver.findElement( By.xpath('//select[@data-test="product-sort-container"]')
);
await sortProduct.click();
let option = await driver.findElement( By.xpath("//option[text()='Name (Z to A)']")
);
await option.click();

    let firstProduct = await driver.findElement(
        By.className('inventory_item_name')
    );

    let productName = await firstProduct.getText();

    assert.strictEqual(productName,'Test.allTheThings() T-Shirt (Red)');

    await driver.sleep(2000);
    await driver.quit();
});
});
