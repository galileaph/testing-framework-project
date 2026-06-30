function log(x) {
    return Math.log(x + 1);
}

function randomNoise() {
    return Math.random() * 5; // componente estocástico
}

function calculateReliability(module) {

    const w1 = 10;
    const w2 = 1.5;
    const w3 = 30;

    const score =
        100 -
        (
            w1 * log(module.complexity) +
            w2 * module.defects +
            w3 * module.flakiness +
            randomNoise()
        );

    return Math.max(0, Math.min(100, score.toFixed(2)));
}

module.exports = { calculateReliability };