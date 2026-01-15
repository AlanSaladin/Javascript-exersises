function divideNumbers(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}

console.log(divideNumbers(10, 2)); // Output: 5
console.log(divideNumbers(7, 0));  // Throws Error: Division by zero is not allowed.