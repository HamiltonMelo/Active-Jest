const { validateUser } = require("../src/validate");

describe("Validate User", () => {

    test("deve validar usuário correto", () => {

        const user = {
            id: 1,
            name: "Alice",
            age: 30,
            roles: ["admin"],
            active: true,
        };

        expect(validateUser(user)).toBe(true);

    });

    test("deve rejeitar usuário inválido", () => {

        const user = {
            id: "1",
            name: "Alice",
            age: 30,
            roles: ["admin"],
            active: true,
        };

        expect(validateUser(user)).toBe(false);

    });

});