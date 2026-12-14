function isEven(number) {
    //return number % 2 === 0;
    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

module.exports = { isEven };
