
// let i = 0
// i <= 100
// i++

// i = i + 1
// i += 1
// i++



for (let i = 10; i < 20; i = i + 1) {
    // Do something in the loop.
}


// Functions

// Regular function:
function hello(name) {
    console.log('Hi, ' + name);
}

hello('Julien');

// Anonymous function:
const myFunction = function (name) {
    console.log('Hi, ' + name);
}

myFunction('Leila');

// Arrow function:
const myArrowFunction = (name) => {
    console.log('Hi, ' + name);
}

myArrowFunction('Marta');

// Arrow function:
const myShortFunction = (name) => console.log('Hi, ' + name)

myShortFunction('Vivia');

const testFunction = () => {
    console.log('Hi who???');
}

testFunction();