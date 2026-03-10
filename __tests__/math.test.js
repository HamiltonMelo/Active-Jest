const { sum, divide } = require("../src/math");
describe("Sample Test Suite", () => {
    test("Matchers", () => {
        expect({ ok: true }).toEqual({ ok: true });
        expect([1, 2, 3]).toContain(3); // erro intencional
        expect("email@dominio.com").toMatch(/@/);
    });

    test("sum: deve somar dois números", () => {
        // Arrange
        const a = 5;
        const b = 7;
        // Act
        const result = sum(a, b);
        // Assert
        expect(result).toBe(12);

    });

    test("divide: deve dividir corretamente", () => {
        expect(divide(10, 2)).toBe(5);
    });

    test("divide: deve lançar erro ao dividir por zero", () => {
        expect(() => divide(10, 0)).toThrow("DIVIDE_BY_ZERO");
    });

    test("exemplo de spy em console.error", () => {
        const spy = jest.spyOn(console, "error").mockImplementation(() => { });
        console.error("algo deu errado");
        expect(spy).toHaveBeenCalledWith("algo deu errado");
        spy.mockRestore();
    });

    test("fake timers: setTimeout", () => {
        jest.useFakeTimers();
        const fn = jest.fn();
        setTimeout(fn, 1000);
        expect(fn).not.toHaveBeenCalled();
        jest.advanceTimersByTime(1000);
        expect(fn).toHaveBeenCalledTimes(1);
        jest.useRealTimers();
    });
});