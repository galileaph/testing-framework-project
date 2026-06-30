const history = {};

function recordExecution(testName, failed) {
    if (!history[testName]) {
        history[testName] = { runs: 0, failures: 0 };
    }

    history[testName].runs++;

    if (failed) {
        history[testName].failures++;
    }
}

function predictRisk(testName) {
    const data = history[testName];

    if (!data) return 0.5; // riesgo neutral inicial

    return data.failures / data.runs;
}

module.exports = {
    recordExecution,
    predictRisk
};