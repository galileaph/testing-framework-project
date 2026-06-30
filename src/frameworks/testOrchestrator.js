const { generateCombinations } = require("./combinationEngine");
const prioritizeTests = require("./riskPrioritizer");
const { predictRisk } = require("./testLearner");

function runOrchestration(inputSets) {

    let tests = generateCombinations(inputSets);

    tests = tests.map(t => ({
        ...t,
        learnedRisk: predictRisk(JSON.stringify(t))
    }));

    const prioritized = prioritizeTests(tests);

    return prioritized;
}

module.exports = runOrchestration;