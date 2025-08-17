function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return 'Really? Divide by 0? Not possible, sorry.'
    }
    return a / b;
}

let currentInput = '';
let previousInput = '';
let operator = null;

function operate(operator, previousInput, currentInput) {
    switch (operator) {
        case '+' :
            return add(previousInput, currentInput);
        case '-' :
            return subtract(previousInput, currentInput);
        case '*' :
            return multiply(previousInput, currentInput);
        case '/' :
            return divide(previousInput, currentInput);
        default :
            return 'Error: Invalid operator';
    }

}

console.log(operate('+', 4, 2));