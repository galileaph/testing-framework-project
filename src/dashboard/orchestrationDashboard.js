const data = window.orchestrationData;

document.getElementById("total").innerText = data.totalCases;

const sorted = [...data.cases].sort((a, b) => b.riskScore - a.riskScore);

const average =
    sorted.reduce((sum, item) => sum + item.riskScore, 0) /
    sorted.length;

document.getElementById("averageRisk").innerText =
    average.toFixed(2);



new Chart(document.getElementById("riskChart"), {

    type: "bar",

    data: {

        labels: sorted.map(test => test.name),

        datasets: [

            {

                label: "Nivel de Riesgo",

                data: sorted.map(test => test.riskScore),

                backgroundColor: [

                    "#ef4444",
                    "#f97316",
                    "#eab308",
                    "#22c55e",
                    "#3b82f6",
                    "#8b5cf6"

                ]

            }

        ]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: true

            }

        },

        scales: {

            y: {

                beginAtZero: true,

                max: 10

            }

        }

    }

});