function validatePositiveNumber(num) {

    if (num < 0) {
        throw new Error("Negative numbers are not allowed.");
    }

    return num;
}

console.log(validatePositiveNumber(10)); // Output: 10
console.log(validatePositiveNumber(-5)); // Throws Error: Negative numbers are not allowed.