const screen = document.getElementById('current');

let currentNumber = '0';
let firstNumber = '';
let symbol = null;

function updateScreen() {
    screen.innerText = currentNumber;
}


function appendNumber(num) {
    if (currentNumber === '0') {
        currentNumber = num; 
    } else {
        currentNumber = currentNumber + num; 
    }
    updateScreen();
}

function appendOperator(op) {
    symbol = op;
    firstNumber = currentNumber;
    currentNumber = '0'; 
}

function compute() {
    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(currentNumber);
    let answer = 0;

    if (symbol === '+') {
        answer = num1 + num2;
    }
    if (symbol === '-') {
        answer = num1 - num2;
    }
    if (symbol === '*') {
        answer = num1 * num2;
    }
    if (symbol === '÷') {
        answer = num1 / num2;
    }

    currentNumber = answer; 
    updateScreen();
}

function clearDisplay() {
    currentNumber = '0';
    firstNumber = '';
    symbol = null;
    updateScreen();
}

function deleteLast() {
    if (currentNumber.length === 1) {
        currentNumber = '0';
    } else {
        currentNumber = currentNumber.slice(0, -1);
    }
    updateScreen();
}