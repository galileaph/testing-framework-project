const runOrchestration = require("../src/frameworks/testOrchestrator");

describe("Combinatorial Orchestration System", () => {

    it("should generate and prioritize test cases", () => {

        const inputSets = {
            browser: ["chrome", "firefox"],
            userRole: ["admin", "guest"]
        };

        const result = runOrchestration(inputSets);

        console.log("Total casos generados:", result.length);
        console.log("Caso más prioritario:", result[0]);

        expect(result.length).toBe(4);
        expect(result[0].riskScore).toBeGreaterThanOrEqual(result[1].riskScore);
    });

});