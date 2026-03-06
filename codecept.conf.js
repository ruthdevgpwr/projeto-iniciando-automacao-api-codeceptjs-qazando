const { setHeadlessWhen, setCommonPlugins } = require('@codeceptjs/configure');
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

/** @type {CodeceptJS.MainConfig} */
exports.config = {
  tests: './*_test.js',
  output: './output',
  helpers: {
    REST: {
      endpoint: 'http://localhost:8080'
    },
    JSONResponse: {}
  },
  include: {
    I: './steps_file.js'
  },
  plugins: {
    htmlReporter: {
      enabled: true
    },
    testomatio: {
    enabled: true,
    require: '@testomatio/reporter/lib/adapter/codecept',
    require: '@testomatio/reporter/codecept',
    apiKey: process.env.TESTOMATIO,
  }
  },
  name: 'automacao-api-codeceptjs'
}