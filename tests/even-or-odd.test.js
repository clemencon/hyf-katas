const { isEven } = require("../src/even-or-odd");

describe("evenOrOdd", () => {
  test("1 is odd", () => {
    expect(isEven(1)).toBe(false);
  });

  test("2 is even", () => {
    expect(isEven(2)).toBe(true);
  });

    test("2 is even", () => {
    expect(isEven(2)).toBe(true);
  });
});