// Write add, subtract, multiply and divide, each taking two numbers.

// Function to add two numbers
const add = (addNum1, addNum2) => addNum1 + addNum2;

// Function to substract two numbers
const subtract = (subsNum1, subsNum2) => subsNum1 - subsNum2;

// Function to Multiply two numbers
const multiply = (multiNum1, multiNum2) => multiNum1 * multiNum2;

// Function to Divide two numbers
const divide = (divNum1, divNum2) => divNum1 / divNum2;

// Make three variables: first number, operator, second number.
let firstNumber = "";
let secondNumber = 0;
let operator = 0;

// Operate function
function operate(operator, firstNumber, secondNumber) {
    if (operator === "+") {
        return add(firstNumber, secondNumber);
    } else if (operator === "-") {
        return subtract(firstNumber, secondNumber);
    } else if (operator === "/") {
        return divide(firstNumber, secondNumber);
    } else if (operator === "*") {
        return multiply(firstNumber, secondNumber);
    } else {
        return "";
    }
}

// Events
const calcText = document.querySelector(".calc-text");
const digits = document.querySelectorAll(".digit");

digits.forEach((digit) => {
    digit.addEventListener("click", () => {
        firstNumber += digit.textContent;
        calcText.textContent = firstNumber;
    });
});