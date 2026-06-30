function generateCombinations(inputSets) {
    const keys = Object.keys(inputSets);

    let combinations = [{}];

    keys.forEach((key) => {
        const values = inputSets[key];
        const temp = [];

        combinations.forEach((comb) => {
            values.forEach((value) => {
                temp.push({
                    ...comb,
                    [key]: value
                });
            });
        });

        combinations = temp;
    });

    return combinations;
}

module.exports = {
    generateCombinations
};