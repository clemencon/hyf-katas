const { hello } = require("../src/hello");

test("Works with the name Alice", () => {
  expect(hello("Alice")).toBe("Hello Alice!");
});

test("Works with the name Julien", () => {
  expect(hello("Julien")).toBe("Hello Julien!");
});