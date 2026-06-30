const fc = require('fast-check');
const binarySearch = require('../src/algorithms/binarySearch');

describe("Property-Based Testing - Binary Search", () => {

    it("should always return correct index or -1", () => {

        fc.assert(

            fc.property(

                fc.array(fc.integer(), { minLength: 1, maxLength: 20 }),

                fc.integer(),

                (arr, target) => {

                    const sorted = [...arr].sort((a, b) => a - b);

                    const result = binarySearch(sorted, target);

                    if (result === -1) {
                        return !sorted.includes(target);
                    }

                    return sorted[result] === target;

                }

            ),

            {
                numRuns: 500
            }

        );

        console.log("✓ Property-Based Testing ejecutó 500 casos.");

    });

});