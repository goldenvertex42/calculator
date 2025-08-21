let firstInput = '';
let secondInput = '';
let currentOperator = null;
let display = document.querySelector('.display');
let buttons = document.querySelectorAll('.button.number');
let clear = document.querySelector('.clear');
let operators = document.querySelectorAll('.button.operator');
let equals = document.querySelector('.button.equals');
let decimal = document.querySelector('.decimal');
let backspace = document.querySelector('.backspace');
let awaitingSecondInput = false;
let decimalAllowed = true;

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

function operate() {
    let result;
    const num1 = parseFloat(firstInput);
    const num2 = parseFloat(secondInput);

    switch (currentOperator) {
        case '+':
            result = add(num1, num2);
            break;
        case '-':
            result = subtract(num1, num2);
            break;
        case '*':
            result = multiply(num1, num2);
            break;
        case '/':
            if (num2 === 0) {
                result = 'Error'; // Handle division by zero
            } else {
                result = divide(num1, num2);
            }
            break;
        default:
            return;
    }
    display.textContent = result;
}

function handleNumberClick(e) {
    value = e.target.textContent;
    if (!isNaN(value) && value !== ' ') {
        if (awaitingSecondInput) {
        secondInput += value;
        display.textContent = secondInput;
        } else {
        firstInput += value;
        display.textContent = firstInput;
        }
    }
};


function handleDecimalPoint() {
    value = '.';
    if (decimalAllowed) {
        if (awaitingSecondInput === true && ['0',''].includes(display.textContent)) {
            secondInput += '0.';
            display.textContent = secondInput;
        } else if (awaitingSecondInput === true) {
            secondInput += value;
            display.textContent = secondInput;
        } else if (awaitingSecondInput === false && ['0',''].includes(display.textContent)) {
            firstInput += '0.';
            display.textContent = firstInput;
        } else {
            firstInput += value;
            display.textContent = firstInput;
        }
    }
    decimalAllowed = false;
}

function handleOperatorClick(e) {
    if (firstInput === '') return;
    if (secondInput !== '' && currentOperator !== null) {
        operate();
        firstInput = display.textContent;
        secondInput = '';
    }
    currentOperator = e.target.textContent;
    awaitingSecondInput = true;
    decimalAllowed = true;
}

function handleEqualsClick() {
    if (firstInput === '' || secondInput === '' || currentOperator === null) return;
    operate();
    firstInput = display.textContent;
    secondInput = '';
    currentOperator = null;
    awaitingSecondInput = false;
    decimalAllowed = true;
}

function clearAll() {
    display.textContent = '';
    firstInput = '';
    secondInput = '';
    operator = '';
    awaitingSecondInput = false;
    decimalAllowed = true;
}

function backSpace() {
    if (awaitingSecondInput === true && display.textContent.length > 0) {
        secondInput = display.textContent.slice(0, -1);
        lastCharacterRemoved = display.textContent.slice(-1);
        display.textContent = secondInput;
        if (lastCharacterRemoved === '.') {
        decimalAllowed = true;
        }
    } else if (awaitingSecondInput === false && display.textContent.length > 0) {
        firstInput = display.textContent.slice(0, -1);
        lastCharacterRemoved = display.textContent.slice(-1);
        display.textContent = firstInput;
        if (lastCharacterRemoved === '.') {
        decimalAllowed = true;
        }
    } else {
        display.textContent = '0';
    }
}

function handleNumberPress(e) {
    value = e;
    if (!isNaN(value) && value !== ' ') {
        if (awaitingSecondInput) {
        secondInput += value;
        display.textContent = secondInput;
        } else {
        firstInput += value;
        display.textContent = firstInput;
        }
    }
}

function handleOperatorPress(e) {
    if (firstInput === '') return;
    if (secondInput !== '' && currentOperator !== null) {
        operate();
        firstInput = display.textContent;
        secondInput = '';
    }
    currentOperator = e;
    awaitingSecondInput = true;
    decimalAllowed = true;
}

function handleKeyPress(e) {
    const key = e.key;

    if (/\d/.test(key)) { // Numbers and decimal
        handleNumberPress(key); 
    } else if (key === '.') {
        handleDecimalPoint();
    } else if (['+', '-', '*', '/'].includes(key)) { // Operators
        handleOperatorPress(key);
    } else if (key === 'Enter') { // Equals
        e.preventDefault();
        operate();
    } else if (key === '=') {
        operate();
    } else if (key === 'Backspace') { // Backspace
        backSpace();
    } else if (key === 'c' || key === 'Escape') { // Clear
        clearAll();
    }
};

buttons.forEach(function(button) {
    button.addEventListener('click', handleNumberClick);
});

operators.forEach(function(button) {
    button.addEventListener('click', handleOperatorClick);
})

equals.addEventListener('click', handleEqualsClick);

clear.addEventListener('click', clearAll);

decimal.addEventListener('click', handleDecimalPoint);

backspace.addEventListener('click', backSpace);

document.addEventListener('keydown', handleKeyPress)