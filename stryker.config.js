// @ts-check
/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
const config = {
  packageManager: "npm",
  reporters: ["html", "clear-text", "progress"],
  testRunner: "jasmine",

  coverageAnalysis: "perTest",

  buildCommand: "npm test",

  jasmineConfigFile: "spec/support/jasmine.json",
};

export default config;