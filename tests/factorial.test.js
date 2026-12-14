const { factorial } = require("../src/factorial");

describe("factorial", () => {
  test("returns 1 for 1", () => {
    expect(factorial(1)).toBe(1);
  });

  test("returns 2 for 2 (2 * 1)", () => {
    expect(factorial(2)).toBe(2);
  });

  test("returns 6 for 3 (3 * 2 * 1)", () => {
    expect(factorial(3)).toBe(6);
  });

  test("returns 120 for 5", () => {
    expect(factorial(5)).toBe(120);
  });

  test("returns 1 for 0 (by definition)", () => {
    expect(factorial(0)).toBe(1);
  });
});
