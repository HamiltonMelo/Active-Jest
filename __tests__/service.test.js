const { processData } = require("../src/service");

describe("Service", () => {

    test("deve processar dados", () => {

        const result = processData(5);

        expect(result).toBeDefined();

    });

});