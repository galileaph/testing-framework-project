function autoIntegrationTest(serviceA, serviceB) {

    return () => {

        const instanceA = new serviceA();
        const instanceB = new serviceB();

        const result = instanceA.connect(instanceB);

        return {
            success: result === true,
            message: result
                ? "Integración exitosa"
                : "Integración fallida"
        };
    };
}

module.exports = autoIntegrationTest;
