const { fizzbuzz } = require("../src/fizzbuzz");

describe("fizzbuzz", () => {

  test('returns 1 for 1', () => {
    expect(fizzbuzz(1)).toBe(1);
  });
  
  test('returns "2" for 2', () => {
    expect(fizzbuzz(2)).toBe(2);
  });

  test.todo('returns "Fizz" for 3');
  
  test.todo('returns "Buzz" for 5');
  test.todo('returns "Fizz" for 9 (multiples of 3)');
  test.todo('returns "Buzz" for 10 (multiples of 5)');
  test.todo('returns "FizzBuzz" for 15');
  test.todo('returns "FizzBuzz" for 30 (multiples of both 3 and 5)');
  test.todo('fizzbuzzUpTo(15) returns the full list from "1" to "FizzBuzz"');
});
