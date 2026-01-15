function divideDigits(num1, num2) {
    if (num2 == 1) 
        return num1;
    else {
        while (num1 % num2 === 0) {
            num1 /= num2;
        }
        return num1;
    }
}

console.log(divide_digit(-12, 2)); // Output: -3
console.log(divide_digit(13, 2)); // Output: 13
console.log(divide_digit(13, 1)); // Output: 13