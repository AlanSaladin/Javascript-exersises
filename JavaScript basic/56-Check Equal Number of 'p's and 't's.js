function division_string_format(num1, num2) {
    if (num2 === 0) {
        return "Division by zero is not allowed.";
    }

    let result = num1 / num2;
    let formatted_result = result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return formatted_result;
}

let dividend = 1000000;
let divisor = 107;

let result = division_string_format(dividend, divisor);
console.log(result);  // Output: "9,345.79"