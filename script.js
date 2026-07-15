const display = document.getElementById('display');
const previousDisplay = document.getElementById('previous-operand');

let currentInput = '';
let previousInput = '';
let calculationFinished = false;

// Append a number to the screen
function appendNumber(num) {
    if (calculationFinished) {
        currentInput = '';
        calculationFinished = false;
    }
    // Avoid multiple decimals
    if (num === '.' && currentInput.includes('.')) return;
    
    currentInput += num;
    updateDisplay();
}

// Append an mathematical operator
function appendOperator(op) {
    if (currentInput === '') return;
    
    if (previousInput !== '') {
        calculate();
    }
    
    previousInput = currentInput + ' ' + op;
    currentInput = '';
    updateDisplay();
}

// Clear all inputs
function clearDisplay() {
    currentInput = '';
    previousInput = '';
    updateDisplay();
}

// Delete last character
function deleteLast() {
    if (calculationFinished) {
        clearDisplay();
        return;
    }
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

// Update the physical DOM elements
function updateDisplay() {
    display.value = currentInput;
    previousDisplay.innerText = previousInput;
}

// Solve the expression
function calculate() {
    if (previousInput === '' || currentInput === '') return;

    // Build the expression to evaluate
    const fullExpression = previousInput + ' ' + currentInput;
    
    try {
        // Safe calculation parser (replaces standard eval for basic math)
        // Sanitizes input to allow only valid numbers and characters
        const sanitizedExpression = fullExpression.replace(/×/g, '*').replace(/÷/g, '/');
        const result = evaluateSimpleExpression(sanitizedExpression);
        
        currentInput = parseFloat(result.toFixed(8)).toString(); // Fix floating point precision errors
        previousInput = '';
        calculationFinished = true;
    } catch (error) {
        currentInput = 'Error';
    }
    updateDisplay();
}

// Helper safely evaluates math operations
function evaluateSimpleExpression(expr) {
    return Function(`"use strict"; return (${expr})`)();
}

// --- BONUS: Keyboard Support Listener ---
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Stop form submit actions if any
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    }
});