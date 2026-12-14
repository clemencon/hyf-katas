const { sumTo } = require("../src/sum-to-n");

describe("sumToN", () => {

  test("returns 1 for n = 1", () => {
    expect(sumTo(1)).toBe(1);
  });

  test.todo("returns 3 for n = 2 (1 + 2)");
  test.todo("returns 15 for n = 5 (1 + 2 + 3 + 4 + 5)");
  test.todo("returns 5050 for n = 100");
  test.todo("returns 0 for n = 0");
});
