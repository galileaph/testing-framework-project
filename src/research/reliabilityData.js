function log(x) {
    return Math.log(x + 1);
}

function randomNoise() {
    return Math.random() * 5;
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


const modules = [
    {
        name: "BinarySearch",
        complexity: 3,
        defects: 1,
        flakiness: 0.1
    },
    {
        name: "UserService",
        complexity: 5,
        defects: 3,
        flakiness: 0.2
    },
    {
        name: "DatabaseService",
        complexity: 7,
        defects: 4,
        flakiness: 0.3
    }
];

const results = modules.map(m => ({
    name: m.name,
    reliability: calculateReliability(m)
}));

window.reliabilityData = results;