const coverageVsDefects = {
    60: 5,
    70: 8,
    80: 12,
    90: 13,
    95: 13
};

function analyzeCorrelation(data) {

    const values = Object.entries(data);

    const correlation = values.map(([coverage, defects]) => {
        return {
            coverage: Number(coverage),
            defects
        };
    });

    return correlation;
}

module.exports = analyzeCorrelation;