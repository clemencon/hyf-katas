const { sumTo } = require("../src/sum-to-n");

describe("sumTo", () => {

  test("returns 1 for n = 1", () => {
    expect(sumTo(1)).toBe(1);
  });

  test("returns 3 for n = 2 (1 + 2)", () => {
    expect(sumTo(2)).toBe(3);
  });

  test("returns 15 n = 5 (1 + 2 + 3 + 4 + 5)", () => {
    expect(sumTo(5)).toBe(15);
  });

  test("returns 5050 for n = 100", () => {
    expect(sumTo(100)).toBe(5050);
  });

  test("returns 0 for n = 0", () => {
    expect(sumTo(0)).toBe(0);
  });
});
