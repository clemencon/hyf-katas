function fizzbuzz(number) {
       if (isDivisible(number, 15)) return "FizzBuzz";
       if (isDivisible(number, 3)) return "Fizz";
       if (isDivisible(number, 5)) return "Buzz";
       return number;
}

function isDivisible(number, divider) {
       return number % divider === 0;
}

module.exports = { fizzbuzz };