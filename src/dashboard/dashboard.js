const data = window.metricsData;

// COMPLEXITY
new Chart(document.getElementById("complexityChart"), {
    type: "bar",
    data: {
        labels: data.cyclomaticComplexity.map(d => d.test),
        datasets: [{
            label: "Complejidad Ciclomática",
            data: data.cyclomaticComplexity.map(d => d.value)
        }]
    }
});

// FLAKY
new Chart(document.getElementById("flakyChart"), {
    type: "bar",
    data: {
        labels: data.flakyTests.map(d => d.test),
        datasets: [{
            label: "Flaky Rate",
            data: data.flakyTests.map(d => d.flakyRate)
        }]
    }
});

// TIME
new Chart(document.getElementById("timeChart"), {
    type: "bar",
    data: {
        labels: data.executionTime.map(d => d.test),
        datasets: [{
            label: "Tiempo (ms)",
            data: data.executionTime.map(d => d.time)
        }]
    }
});

// COVERAGE
new Chart(document.getElementById("coverageChart"), {
    type: "line",
    data: {
        labels: data.coverageVsDefects.map(d => d.coverage + "%"),
        datasets: [{
            label: "Defectos detectados",
            data: data.coverageVsDefects.map(d => d.defects)
        }]
    }
});