function check_arithmetic_expression (x, y, z) {
    return x + y === z || x - y === z || x * y === z || (y !== 0 && x / y === z);
}

console.log(check_arithmetic_expression(10, 5, 15));  // true
console.log(check_arithmetic_expression(10, 5, 5));   // true
console.log(check_arithmetic_expression(10, 5, 50));  // true
console.log(check_arithmetic_expression(10, 5, 2));   // true
console.log(check_arithmetic_expression(10, 5, 3));   // false