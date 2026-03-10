const logger = require("../src/logger");

describe("Logger", () => {

    test("deve chamar console.log", () => {
        console.log = jest.fn();

        logger.log("teste");

        expect(console.log).toHaveBeenCalledWith("teste");
    });

});