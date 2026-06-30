async function runFlakyTest(testFn, iterations = 20) {

    let failures = 0;

    for (let i = 0; i < iterations; i++) {
        try {
            await testFn();
        } catch (e) {
            failures++;
        }
    }

    const flakyRate = failures / iterations;

    return {
        flakyRate,
        isFlaky: flakyRate > 0 && flakyRate < 1
    };
}

module.exports = runFlakyTest;