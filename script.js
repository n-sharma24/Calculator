const display = document.getElementById("display");
let current = "0";
let previous = null;
let operator = null;
let resetNext = false;
function updateDisplay() {
display.value = current;
}
function inputNumber(number) {
if (resetNext || current === "Error") {
current = number;
resetNext = false;} 
else if (current === "0") {
current = number;} 
else if (current.replace("-", "").length < 12) {
current += number;}
updateDisplay();
}
function inputDecimal() {
if (resetNext || current === "Error") {
current = "0";
resetNext = false;}
if (!current.includes(".")) {
current += ".";
}
updateDisplay();
}
function chooseOperator(op) {
if (current === "Error") return;
if (operator && !resetNext) {
calculate();
}
previous = Number(current);
operator = op;
resetNext = true;
}
function calculate() {
if (operator === null || previous === null) return;
const second = Number(current);
let result;
switch (operator) {
case "+":
result = previous + second;
break;
case "-":
result = previous - second;
break;
case "*":
result = previous * second;
break;
case "/":
if (second === 0) {
current = "Error";
previous = null;
operator = null;
resetNext = true;
updateDisplay();
return;
}
result = previous / second;
break;
default:
return;
}
current = String(Number(result.toPrecision(10)));
previous = null;
operator = null;
resetNext = true;
updateDisplay();
}
function clearCalculator() {
current = "0";
previous = null;
operator = null;
resetNext = false;
updateDisplay();
}
function deleteNumber() {
if (resetNext || current === "Error") {
current = "0";
resetNext = false;
} 
else {
current = current.length > 1
? current.slice(0, -1)
: "0";
}
updateDisplay();
}
function percentage() {
if (current !== "Error") {
current = String(Number(current) / 100);
updateDisplay();}
}
document.querySelector(".buttons").addEventListener("click", (event) => {
const button = event.target.closest("button");
if (!button) return;
if (button.dataset.number !== undefined) {
inputNumber(button.dataset.number);
} 
else if (button.dataset.operator) {
chooseOperator(button.dataset.operator);
} 
else {
switch (button.dataset.action) {
case "clear":
clearCalculator();
break;
case "delete":
deleteNumber();
break;
case "decimal":
inputDecimal();
break;
case "percent":
percentage();
break;
case "calculate":
calculate();
break;
}}
});
updateDisplay();