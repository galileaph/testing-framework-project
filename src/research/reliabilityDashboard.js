const data = window.reliabilityData;

const labels = data.map(d => d.name);
const values = data.map(d => d.reliability);

document.getElementById("summary").innerText =
    "Predicción de confiabilidad por módulo";

new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
        labels,
        datasets: [{
            label: "Reliability Score",
            data: values
        }]
    }
});