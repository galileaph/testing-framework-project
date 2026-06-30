const runPipeline = require("../src/frameworks/pipeline/testingPipeline");

describe("Testing Pipeline",()=>{

    it("should execute the complete testing pipeline",()=>{

        const report=runPipeline();

        expect(report.unitTests.failed).toBe(0);

        expect(report.coverage.lines).toBeGreaterThan(90);

        expect(report.mutation.mutationScore).toBeGreaterThan(80);

        console.log("Pipeline ejecutado correctamente");

    });

});