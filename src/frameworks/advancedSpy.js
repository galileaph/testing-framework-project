function createAdvancedSpy(config) {

    const calls = [];

    return {

        invoke(...args) {

            calls.push(args);

            if(config.error)
                throw new Error(config.error);

            return config.response;
        },

        getCalls() {
            return calls;
        }

    };
}

module.exports = createAdvancedSpy;