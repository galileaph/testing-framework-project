const autoIntegrationTest =
require('../src/frameworks/autointegracion');

const UserService =
require('../src/services/UserService');

const DatabaseService =
require('../src/services/DatabaseService');

describe("Auto Integration Framework", () => {

    it("should detect valid integration", () => {

        const test =
            autoIntegrationTest(
                UserService,
                DatabaseService
            );

        const result = test();

        expect(result.success).toBeTrue();
    });

});