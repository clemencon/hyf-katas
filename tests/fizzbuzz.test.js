const { fizzbuzz, fizzbuzzUpTo } = require("../src/fizzbuzz");

describe("fizzbuzz", () => {
  test("returns 1 for 1", () => {
    expect(fizzbuzz(1)).toBe(1);
  });

  test("returns 2 for 2", () => {
    expect(fizzbuzz(2)).toBe(2);
  });

  test('returns "Fizz" for 3', () => {
    expect(fizzbuzz(3)).toBe("Fizz");
  });

  test('returns "Buzz" for 5', () => {
    expect(fizzbuzz(5)).toBe("Buzz");
  });

  test('returns "Fizz" for 9 (multiples of 3)', () => {
    expect(fizzbuzz(9)).toBe("Fizz");
  });

  const arrowFunction = () => {
    expect(true).toBe(true);
  };

  test('a string description', arrowFunction)

  test('returns "Buzz" for 10 (multiples of 5)', () => {
    expect(fizzbuzz(10)).toBe("Buzz");
  });

  test('returns "FizzBuzz" for 15', () => {
    expect(fizzbuzz(15)).toBe("FizzBuzz");
  });

  test('returns "FizzBuzz" for 30 (multiples of both 3 and 5)', () => {
    expect(fizzbuzz(30)).toBe("FizzBuzz");
  });
});
