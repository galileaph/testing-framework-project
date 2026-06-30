async function measureExecutionTime(testFn) {

    const start = performance.now();

    await testFn();

    const end = performance.now();

    return {
        durationMs: end - start
    };
}

module.exports = measureExecutionTime;