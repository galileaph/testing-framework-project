const data=window.pipelineData;

document.getElementById("pipelineStatus").innerText=data.pipelineStatus;

document.getElementById("mutationScore").innerText=data.mutationScore+" %";

document.getElementById("reliability").innerText=data.reliability+" %";

new Chart(

document.getElementById("coverageChart"),

{

type:"bar",

data:{

labels:Object.keys(data.coverage),

datasets:[{

label:"Cobertura (%)",

data:Object.values(data.coverage),

backgroundColor:[

"#2563eb",

"#16a34a",

"#eab308",

"#dc2626"

]

}]

},

options:{

responsive:true,

plugins:{

legend:{

display:true

}

},

scales:{

y:{

beginAtZero:true,

max:100

}

}

}

}

);