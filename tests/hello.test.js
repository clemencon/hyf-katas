const { hello } = require("../src/hello");

test("hello greets by name", () => {
  expect(hello("Alice")).toBe("Hello Alice!");
});
