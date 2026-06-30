const staticAnalysis = require("./staticAnalyzer");
const unitTests = require("./unitTestRunner");
const coverage = require("./coverageRunner");
const mutation = require("./mutationRunner");
const combinatorial = require("./combinatorialRunner");
const codeless = require("./codelessRunner");
const prediction = require("./predictiveRunner");

function runPipeline(){

    console.log("\n========== TESTING PIPELINE ==========\n");

    const report={

        staticAnalysis:staticAnalysis(),

        unitTests:unitTests(),

        coverage:coverage(),

        mutation:mutation(),

        combinatorial:combinatorial(),

        codeless:codeless(),

        prediction:prediction()

    };

    console.log("\n========== PIPELINE FINALIZADO ==========\n");

    return report;

}

module.exports=runPipeline;