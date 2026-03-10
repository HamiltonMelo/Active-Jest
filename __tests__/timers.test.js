const { wait } = require("../src/timers");

describe("Timers", () => {

    test("deve esperar e retornar valor", async () => {

        const result = await wait("ok");

        expect(result).toBe("ok");

    });

});