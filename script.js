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
let secondNumber = "";
let operator = "";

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
const calculators = document.querySelectorAll(".calculate");

// Event for every number clicked.
digits.forEach((digit) => {
  digit.addEventListener("click", () => {
    if (operator === "") {
       firstNumber += digit.textContent;
       calcText.textContent = firstNumber;
    } else {
        secondNumber += digit.textContent;
        calcText.textContent = secondNumber;
    }
    console.log(`${firstNumber} ${operator} ${secondNumber}`);
  });
});

// Event for every Operator clicked.
calculators.forEach((calculator) => {
    calculator.addEventListener("click", () => {
        operator = calculator.textContent;
        calcText.textContent = operator;
    });
});

