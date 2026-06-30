const ENV = {
  // Base URL for application under test
  baseUrl: 'https://www.saucedemo.com/',

  // Test users for SauceDemo
  users: {
    valid: {
      username: 'standard_user',
      password: 'secret_sauce'
    },

    invalidUsername: {
        username: 'salah_user',
        password: 'secret_sauce'

    },

    wrongPassword: {
        username: 'standard_user',
        password: 'password_salah'
    },


    lockedOut: {
      username: 'locked_out_user',
      password: 'secret_sauce'
    }
  },

  // Expected values for assertions
  expected: {
    loginSuccessTitle: 'Products',
    invalidCredentialMessage:
        'Epic sadface: Username and password do not match any user in this service',

    lockedOutMessage:
        'Epic sadface: Sorry, this user has been locked out.'
  },

  // Timeouts in milliseconds
  timeouts: {
    implicitWait: 10000,
    explicitWait: 5000,
    pageLoadTimeout: 30000
  }
};

module.exports = ENV;
