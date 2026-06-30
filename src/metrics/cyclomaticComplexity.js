function calculateComplexity(testCode) {
    let complexity = 1;

    const patterns = [
        /if\s*\(/g,
        /for\s*\(/g,
        /while\s*\(/g,
        /&&/g,
        /\|\|/g,
        /\?/g
    ];

    patterns.forEach((pattern) => {
        const matches = testCode.match(pattern);
        if (matches) {
            complexity += matches.length;
        }
    });

    return complexity;
}

module.exports = calculateComplexity;