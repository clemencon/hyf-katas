# hyf-katas

## Install

Requires Node.js

```sh
git clone https://github.com/clemencon/hyf-katas.git
cd hyf-katas
npm install
```

## Run the tests

```sh
npm test             # run once
npm run test:watch   # re-run on file changes
```

## Katas

1. [Even or odd](tests/even-or-odd.test.js): if statements
2. [Sum from 1 to n](tests/sum-to-n.test.js): loops
3. [Factorial](tests/factorial.test.js): loops
4. [FizzBuzz](tests/fizzbuzz.test.js): loops and if statements
5. [Palindrome](tests/palindrome.test.js): loops and if statements
6. [Rock, paper, scissors](tests/rock-paper-scissors.test.js): objects and classes

Every test starts as a `test.todo`, so the suite starts out passing.

To work on a kata:

1. Uncomment the `require` line at the top of the test file.
2. Create the matching file in `src/`.
3. Turn the first `test.todo("...")` into a real test with `test("...", () => { ... })`, then make it pass.
4. Do the same for the next todo.
