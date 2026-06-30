const calculateComplexity = require("./cyclomaticComplexity");
const runFlakyTest = require("./flakyDetector");
const measureExecutionTime = require("./executionTime");
const analyzeCorrelation = require("./coverageVsDefects");

module.exports = {
    calculateComplexity,
    runFlakyTest,
    measureExecutionTime,
    analyzeCorrelation
};