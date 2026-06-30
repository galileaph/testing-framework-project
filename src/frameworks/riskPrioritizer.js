/**
 * Priorizador de pruebas por riesgo
 */

function calculateRisk(testCase) {
    let risk = 0;

    // reglas simples de riesgo
    if (testCase.inputSize > 100) risk += 3;
    if (testCase.type === "edge") risk += 5;
    if (testCase.userRole === "admin") risk += 2;
    if (testCase.expectedFailure === true) risk += 4;

    return risk;
}

function prioritizeTests(testCases) {
    return testCases
        .map(tc => ({
            ...tc,
            riskScore: calculateRisk(tc)
        }))
        .sort((a, b) => b.riskScore - a.riskScore);
}

module.exports = prioritizeTests;