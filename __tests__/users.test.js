const { createUser } = require("../src/users");
describe("createUser()", () => {
    test("deve criar usuário com nome e idade", () => {
        const user = createUser("Alice", 30);
        expect(user.name).toBe("Alice");
        expect(user.age).toBe(30);
        expect(user).toEqual({
            id: expect.any(Number),
            name: "Alice",
            age: 30,
            roles: ["user"],
            active: true,
        });

    });
});