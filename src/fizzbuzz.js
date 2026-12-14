function fizzbuzz(number) {

//if nunber divisible by 3 return "Fizz"
//if number divisible by 5 return "Buzz"
// if number is divisible both by 3 AND 5 return "FizzBuzz"
//if number can't be divisible by 3 AND/OR 5 return number

 if (number % 3 === 0) {
        return "Fizz";
    } else 
        if (number % 5 === 0) {
        return "Buzz";
    } else
        if (number % 3 === 0 && number % 5 === 0) {
        return "FizzBuzz";
    } else 
    return number;
}

module.exports = { fizzbuzz };