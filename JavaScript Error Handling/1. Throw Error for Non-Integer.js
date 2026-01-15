function validateInteger(number) {
    if (!Number.isInteger(number)) {
        throw new Error("Input must be an integer.");
    }
    console.log("Input is a valid integer:", number);
}

try {
    validateInteger(10);
    validateInteger(3.14); // This will throw an error
}
catch (error) {
    console.log('Error caught:', error.message);
}