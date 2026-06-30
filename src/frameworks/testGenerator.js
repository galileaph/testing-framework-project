function generateTests(fn, types) {

    const tests = [];

    types.forEach(type => {

        switch (type) {

            case "number":

                tests.push({
                    input: [1, 2],
                    expected: 3
                });

                break;

            case "negative":

                tests.push({
                    input: [-1, -2],
                    expected: -3
                });

                break;
        }
    });

    return tests;
}

module.exports = generateTests;