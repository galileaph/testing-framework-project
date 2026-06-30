window.metricsData = {
    cyclomaticComplexity: [
        { test: "binarySearch contract", value: 3 },
        { test: "property-based test", value: 5 },
        { test: "integration test", value: 4 }
    ],

    flakyTests: [
        { test: "integration test", flakyRate: 0.1 },
        { test: "property-based test", flakyRate: 0.0 }
    ],

    executionTime: [
        { test: "binarySearch", time: 2 },
        { test: "property-based", time: 120 },
        { test: "integration", time: 30 }
    ],

    coverageVsDefects: [
        { coverage: 60, defects: 5 },
        { coverage: 70, defects: 8 },
        { coverage: 80, defects: 12 },
        { coverage: 90, defects: 13 },
        { coverage: 95, defects: 13 }
    ]
};