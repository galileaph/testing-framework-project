const generateTests = require('../src/frameworks/testGenerator');
const sum = require('../src/services/sum');

describe("Generated Tests", () => {

    const tests = generateTests(sum, ["number", "negative"]);

    tests.forEach(test => {

        it(`should return ${test.expected} for input ${test.input}`, () => {

            expect(
                sum(...test.input)
            ).toBe(test.expected);

        });

    });

});