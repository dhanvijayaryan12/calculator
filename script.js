// Get the input element where the result is displayed
const resultInput = document.getElementById('result');

// Function to insert a value (number or operator) into the display
function insertValue(value) {
    resultInput.value += value;
}

// Function to clear the entire result display
function clearResult() {
    resultInput.value = '';
}

// Function to delete the last character from the display
function deleteResult() {
    resultInput.value = resultInput.value.slice(0, -1);
}

// Function to calculate the final result
function calculateResult() {
    try {
        // Use eval() to calculate the expression in the input field
        // Note: eval() can be a security risk in production, but is acceptable for simple learning projects.
        resultInput.value = eval(resultInput.value);
    } catch (error) {
        // Handle potential errors (e.g., invalid expressions)
        resultInput.value = 'Error';
    }
}

  