function divideNumbers(a, b) {
    try {
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new TypeError("Both arguments must be numbers.");
        }

        if (b === 0) {
            throw new RangeError("Division by zero is not allowed.");
        }

        const result = a / b;
        console.log('Result:', result);
    } catch (error) {
        console.log('Error caught:', error.message);
    } finally {
        console.log('Execution completed.');
    }
}

divideNumbers(10, 2);
divideNumbers(7, 0);
divideNumbers(10, '2');